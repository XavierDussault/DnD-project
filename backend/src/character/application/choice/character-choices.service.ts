import { Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from '~dtos/requests/character/update-choice-request';
import { CharacterProficiencyService } from '../character-proficiencies.service';
import { Character, Choice } from '../../domain/character';
import { findMaxSpellLevel, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { Choices } from '~dtos/dto/character-dto';
import { ChoiceHandler } from './choice-handlers/choice.handler';
import { CHOICE_HANDLERS } from '../../choice-handler.token';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { ChoiceValidationService } from './choice-validation.service';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';
import { DomainError } from 'src/errors/domain/domain-error';

@Injectable()
export class CharacterChoiceService {
  constructor(
    @Inject(CHOICE_HANDLERS)
    private readonly handlers: ChoiceHandler[],
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(ChoiceValidationService)
    private readonly validationService: ChoiceValidationService,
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
  }

  removeHigherLevelChoices(
    character: Character,
    referenceClass: CharacterClass,
    newLevel: number,
  ) {
    character.choices.classSelection.forEach((choice) => {
      if (newLevel < choice.level) {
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

    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => choice.level <= newLevel,
    );

    this.removeInvalidChoices(character);

    character.spells = character.spells.filter((spell) =>
      this.findHigherLevelSpells(
        referenceClass,
        newLevel,
        spell.name,
        spell.edition,
      ),
    );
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
    character.choices[section] = value
      ? character.choices[section].map((choice: Choice) =>
          choice.id === id ? { ...choice, value } : choice,
        )
      : character.choices[section].filter((choice: Choice) => choice.id !== id);
  }

  private findHigherLevelSpells(
    referenceClass: CharacterClass,
    newLevel: number,
    name: SpellName,
    edition?: number,
  ) {
    const matchingSpell = findReferenceSpell(name, edition);

    const maxSpellLevel = findMaxSpellLevel(referenceClass, newLevel);
    return matchingSpell?.level <= maxSpellLevel;
  }
}
