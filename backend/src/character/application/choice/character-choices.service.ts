import { Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { Choices } from '~dtos/dto/character-dto';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { ClassName } from '~dtos/enums/class-name';
import { EldritchInvocationName } from '~dtos/enums/eldritch-invocation/eldritch-invocation-name';
import { FightingStyleName } from '~dtos/enums/fighting-style-name';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { CharacterClass, SubClass } from '~dtos/types/character-class.type';
import Spell from '~dtos/types/spell.type';
import { findChosenSubclass } from '~dtos/utils/classNameUtils';
import {
  getFightingStyleCantripClass,
  isFightingStyleCantripChoice,
} from '~dtos/utils/fightingStyleUtils';
import { findMaxSpellLevel, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { CHOICE_HANDLERS } from '../../choice-handler.token';
import { Character, Choice } from '../../domain/character';
import { CharacterActionUsageService } from '../character-action-usage.service';
import { CharacterProficiencyService } from '../character-proficiencies.service';
import { CharacterSpellService } from '../classSelection/spells/character-spells.service';
import { ChoiceHandler } from './choice-handlers/choice.handler';
import { ChoiceValidationService } from './choice-validation.service';

const SUBCLASS_SPELLCASTING_LEVEL = 3;

@Injectable()
export class CharacterChoiceService {
  constructor(
    @Inject(CHOICE_HANDLERS)
    private readonly handlers: ChoiceHandler[],
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(ChoiceValidationService)
    private readonly validationService: ChoiceValidationService,
    @Inject(CharacterActionUsageService)
    private readonly actionUsageService: CharacterActionUsageService,
    @Inject(CharacterSpellService)
    private readonly spellService: CharacterSpellService,
  ) {}

  updateCharacterChoice(character: Character, request: UpdateChoiceRequest) {
    const newChoice = {
      id: request.id,
      value: request.value,
      level: request.level,
    };

    const existingChoice: Choice | undefined = character.choices[
      request.section
    ].find((choice: Choice) => choice.id === newChoice.id);

    try {
      if (existingChoice) {
        this.updateChoices(character, request, existingChoice.value);
      } else {
        character.choices[request.section].push(newChoice);
      }

      const handlers = this.handlers.filter((h) => h.supports(request));

      handlers.forEach((handler) =>
        handler.handle(
          character,
          request.section as keyof Choices,
          newChoice,
          existingChoice,
        ),
      );
    } catch (e: unknown) {
      if (e instanceof Error && 'status' in e) {
        throw e;
      }

      throw new UnhandledActionException(
        'Unexpected error in choice handling',
        { cause: e instanceof Error ? e : undefined },
      );
    }

    this.actionUsageService.reconcileCharacterActionUsages(character);
  }

  removeHigherLevelChoices(
    character: Character,
    referenceClass: CharacterClass,
    newLevel: number,
  ) {
    const isLostChoice = (choice: Choice) =>
      choice.level > newLevel &&
      !this.belongsToAnotherClass(character, choice, referenceClass.type);
    const subclass = findChosenSubclass(character.choices, referenceClass);

    character.choices.classSelection.forEach((choice) => {
      if (isLostChoice(choice)) {
        const proficiencyKey = this.proficiencyService.findProficiencyKey(
          choice.id,
        );
        if (proficiencyKey) {
          this.proficiencyService.updateProficiencies(
            character,
            proficiencyKey,
            choice.value,
          );
        }
      }
    });

    this.removeFightingStyleCantrips(character, isLostChoice);
    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => !isLostChoice(choice),
    );

    this.removeInvalidChoices(character);

    character.spells = character.spells.filter(
      ({ spell, className }) =>
        !this.isSpellFromClass(character, className, referenceClass, subclass) ||
        this.canStillCastSpell(spell, newLevel, referenceClass, subclass),
    );
  }

  removeClassChoices(character: Character, className: ClassName): Choice[] {
    const { classSelection } = character.choices;
    const keptChoices = classSelection.filter((choice) =>
      this.belongsToAnotherClass(character, choice, className),
    );
    character.choices = { ...character.choices, classSelection: keptChoices };

    return classSelection.filter((choice) => !keptChoices.includes(choice));
  }

  removeInvalidChoices(character: Character) {
    this.validationService.removeInvalidChoices(character);
  }

  clearAllSectionChoices(character: Character, section: keyof Choices) {
    character.choices = { ...character.choices, [section]: [] };
  }

  private updateChoices(
    character: Character,
    { section, id, value }: UpdateChoiceRequest,
    oldValue: string,
  ) {
    if (oldValue === 'Humanoid') {
      character.choices[section] = character.choices[section].filter(
        (choice) =>
          !choice.id.includes('humanoid') ||
          (choice.id.includes('humanoid') && choice.id === id),
      );
    } else if (
      id.includes(`${ClassName.FIGHTER}.${ClassFeatureName.FIGHTING_STYLE}`) &&
      oldValue === FightingStyleName.SUPERIOR_TECHNIQUE
    ) {
      character.choices[section] = character.choices[section].filter(
        (choice) =>
          !choice.id.includes(
            `${ClassName.FIGHTER}.${ClassFeatureName.FIGHTING_STYLE}`,
          ) ||
          (choice.id.includes(
            `${ClassName.FIGHTER}.${ClassFeatureName.FIGHTING_STYLE}`,
          ) &&
            choice.id === id),
      );
    } else if (
      id.includes(SubClassFeatureName.ASPECT_OF_THE_BEAST) &&
      oldValue === 'Tiger'
    ) {
      character.choices[section] = character.choices[section].filter(
        (choice: Choice) => {
          const shouldKeepChoice =
            !choice.id.includes(SubClassFeatureName.ASPECT_OF_THE_BEAST) ||
            (choice.id.includes(SubClassFeatureName.ASPECT_OF_THE_BEAST) &&
              choice.id === id);

          if (!shouldKeepChoice) {
            this.proficiencyService.updateProficiencies(
              character,
              'skills',
              choice.value,
            );
          }
          return shouldKeepChoice;
        },
      );
    }

    if (getFightingStyleCantripClass(oldValue)) {
      const [, className] = id.split('.');
      this.removeFightingStyleCantrips(character, (choice) =>
        choice.id.includes(`.${className}.`),
      );
    }

    character.choices[section] = value
      ? character.choices[section].map((choice: Choice) =>
          choice.id === id ? { ...choice, value } : choice,
        )
      : character.choices[section].filter((choice: Choice) => choice.id !== id);

    if (oldValue === EldritchInvocationName.BOOK_OF_ANCIENT_SECRETS) {
      this.validationService.removeOrphanedRitualSpells(character);
    }
  }

  private removeFightingStyleCantrips(
    character: Character,
    shouldRemove: (choice: Choice) => boolean,
  ) {
    const removedChoices = character.choices.classSelection.filter(
      (choice) =>
        isFightingStyleCantripChoice(choice.id) && shouldRemove(choice),
    );

    character.spells = removedChoices.reduce((spells, { id, value }) => {
      const [, className] = id.split('.');
      return this.spellService.removeSpell(
        spells,
        value as SpellName,
        className as ClassName,
      );
    }, character.spells);
    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => !removedChoices.includes(choice),
    );
  }

  private belongsToAnotherClass(
    { classes }: Character,
    { id }: Choice,
    className: ClassName,
  ) {
    const idSegments = id.split('.');
    return classes.some(
      ({ name }) => name !== className && idSegments.includes(name),
    );
  }

  private isSpellFromClass(
    { classes }: Character,
    spellClassName: ClassName,
    { type }: CharacterClass,
    subclass?: SubClass,
  ) {
    const belongsToAnotherClass = classes.some(
      ({ name }) => name !== type && name === spellClassName,
    );
    return (
      !belongsToAnotherClass &&
      [type, subclass?.spellCastingClass].includes(spellClassName)
    );
  }

  private canStillCastSpell(
    { name, edition }: Spell,
    newLevel: number,
    referenceClass: CharacterClass,
    subclass?: SubClass,
  ) {
    const isSubclassCaster = Boolean(subclass?.spellCastingClass);
    if (isSubclassCaster && newLevel < SUBCLASS_SPELLCASTING_LEVEL) {
      return false;
    }

    const maxSpellLevel = isSubclassCaster
      ? findMaxSpellLevel(subclass, newLevel, true)
      : findMaxSpellLevel(referenceClass, newLevel);
    return findReferenceSpell(name, edition)?.level <= maxSpellLevel;
  }
}
