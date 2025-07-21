import { Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from '~dtos/requests/character/update-choice-request';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { Character, Choice } from '../domain/character';
import { findMaxSpellLevel, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { Choices } from '~dtos/dto/character-dto';
import { ChoiceHandler } from './choice-handlers/choice.handler';
import { UnhandledChoiceException } from '../domain/exceptions/unhandled-choice-exception';
import { CHOICE_HANDLERS } from '../choice-handler.token';

@Injectable()
export class CharacterChoiceService {
  constructor(
    @Inject(CHOICE_HANDLERS)
    private readonly handlers: ChoiceHandler[],
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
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

    const handler = this.handlers.find((h) => h.supports(request));
    if (!handler) {
      throw new UnhandledChoiceException();
    }

    handler.handle(
      character,
      request.section as keyof Choices,
      newChoice,
      existingChoice,
    );
    if (existingChoice) {
      this.updateChoices(character, request, existingChoice.value);
    } else {
      character.choices[request.section].push(newChoice);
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

    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => {
        if (choice.id.includes('spell.')) {
          return this.findHigherLevelSpells(
            referenceClass,
            newLevel,
            choice.value as SpellName,
          );
        }

        return true;
      },
    );

    character.spells = character.spells.filter(
      (spell) =>
        this.findHigherLevelSpells(
          referenceClass,
          newLevel,
          spell.name,
          spell.edition,
        ) &&
        character.choices.classSelection.some(
          (choice) => choice.value === spell.name,
        ),
    );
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
        (choice) => !choice.id.includes('humanoid') && choice.id !== id,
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
