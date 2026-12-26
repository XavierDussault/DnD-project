import { Inject, Injectable } from '@nestjs/common';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { RITUAL_SPELLS_OPTION_TYPE } from '~dtos/constants/spells/spell.options';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { ClassName } from '~dtos/enums/class-name';
import { ELDRITCH_INVOCATIONS } from '~dtos/enums/eldritch-invocation/eldritch-invocation';
import { EldritchInvocationName } from '~dtos/enums/eldritch-invocation/eldritch-invocation-name';
import { ELEMENT_DISCIPLINES } from '~dtos/enums/four-elements-disciplines/four-elements-disciplines';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { getReferenceClass } from '~dtos/utils/classNameUtils';
import { getReferenceFeat } from '~dtos/utils/speciesUtils';
import { CharacterStatsService } from '../character-stats.service';
import { FeatChoiceHandler } from './choice-handlers/feats-choice.handler';

@Injectable()
export class ChoiceValidationService {
  constructor(
    @Inject(FeatChoiceHandler)
    private readonly featChoiceHandler: FeatChoiceHandler,
    @Inject(CharacterStatsService)
    private readonly statsService: CharacterStatsService,
  ) {}

  removeInvalidChoices(character: Character) {
    const validationCharacter: Character = {
      ...character,
      abilityScores: this.statsService.calculateAbilityScores(
        character.choices,
        character.abilityScores,
      ),
    };

    this.clearFeatChoices(validationCharacter, 'classSelection');
    this.clearFeatChoices(validationCharacter, 'species');

    character.choices = validationCharacter.choices;

    const { matchingClass } = getReferenceClass(
      { ...character, hitDice: [], name: '' },
      ClassName.MONK,
    );
    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => {
        return (
          this.meetsEldritchInvocationConditions(validationCharacter, choice) &&
          this.meetsElementalDisciplineConditions(
            choice,
            matchingClass?.level,
          ) &&
          this.meetsFeatConditions(validationCharacter, choice)
        );
      },
    );
    this.removeOrphanedRitualSpells(character);
    character.choices.species = character.choices.species.filter((choice) => {
      return this.meetsFeatConditions(validationCharacter, choice);
    });
  }

  removeOrphanedRitualSpells(character: Character) {
    const hasRitualBook = character.choices.classSelection.some(
      ({ value }) => value === EldritchInvocationName.BOOK_OF_ANCIENT_SECRETS,
    );

    if (!hasRitualBook) {
      character.choices.classSelection =
        character.choices.classSelection.filter(
          ({ id }) => !id.startsWith(`${RITUAL_SPELLS_OPTION_TYPE}.`),
        );
    }
  }

  private meetsEldritchInvocationConditions(
    character: Character,
    choice: Choice,
  ): boolean {
    if (!choice.id.includes(ClassFeatureName.ELDRITCH_INVOCATIONS)) {
      return true;
    }

    const chosenInvocations = ELDRITCH_INVOCATIONS.find(
      (invocation) => invocation.name === choice.value,
    );

    return (
      chosenInvocations?.prerequisities === undefined ||
      chosenInvocations?.prerequisities({
        ...character,
        name: character.name ?? '',
        hitDice: [],
        inventoryId: '',
      })
    );
  }

  private meetsElementalDisciplineConditions(
    choice: Choice,
    newLevel: number,
  ): boolean {
    if (!choice.id.includes(SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS)) {
      return true;
    }

    const chosenDiscipline = ELEMENT_DISCIPLINES.find(
      (discipline) => discipline.name === choice.value,
    );

    return (
      chosenDiscipline?.level === undefined ||
      chosenDiscipline.level <= newLevel
    );
  }

  private meetsFeatConditions(character: Character, choice: Choice): boolean {
    if (!choice.id.includes('feats.')) {
      return true;
    }

    const referenceFeat = getReferenceFeat(choice.value);

    return (
      !referenceFeat?.prerequesite ||
      referenceFeat?.prerequesite.condition({
        ...character,
        name: character.name ?? '',
        hitDice: [],
        inventoryId: '',
      })
    );
  }

  private clearFeatChoices(character: Character, section: keyof Choices) {
    character.choices[section].forEach((choice) => {
      if (!this.meetsFeatConditions(character, choice)) {
        this.featChoiceHandler.handle(
          character,
          section,
          { ...choice, value: '' },
          choice,
        );
      }
    });
  }
}
