import { Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from '~dtos/requests/character/update-choice-request';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { Character, Choice, Proficiencies } from '../domain/character';
import { findMaxSpellLevel } from '~dtos/utils/spellsUtils';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { ALL_SPELLS } from '~dtos/constants/spells/spell';

@Injectable()
export class CharacterChoiceService {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
  ) {}

  updateCharacterChoice(character: Character, request: UpdateChoiceRequest) {
    const newChoice = {
      id: request.id,
      value: request.value,
      level: request.level,
    };
    const proficiencyKey = this.findProficiencyKey(request.id);

    const existingChoice: Choice | undefined = character.choices[
      request.section
    ].find((choice: Choice) => choice.id === newChoice.id);

    if (existingChoice) {
      this.updateChoices(character, request.section, request.id, request.value);
      if (proficiencyKey) {
        this.proficiencyService.updateProficiencies(
          character,
          proficiencyKey,
          existingChoice.value,
          request.value,
        );
      }
    } else {
      character.choices[request.section].push(newChoice);
      if (proficiencyKey) {
        this.proficiencyService.addProficiency(
          character,
          proficiencyKey,
          newChoice.value,
        );
      }
    }
  }

  removeHigherLevelChoices(
    character: Character,
    referenceClass: CharacterClass,
    newLevel: number,
  ) {
    character.choices.classSelection.forEach((choice) => {
      if (newLevel < choice.level) {
        const proficiencyKey = this.findProficiencyKey(choice.id);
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
        const matchingSpell = ALL_SPELLS.find(
          (spell) => spell.name === choice.value,
        );

        const maxSpellLevel = findMaxSpellLevel(referenceClass, newLevel);
        return (
          choice.id.includes('spell.') && matchingSpell?.level <= maxSpellLevel
        );
      },
    );
  }

  clearAllChoices(character: Character) {
    character.choices = { classSelection: [], background: [], species: [] };
  }

  private updateChoices(
    character: Character,
    section: string,
    id: string,
    newValue?: string,
  ) {
    const choices: Choice[] = character.choices[section];
    const oldValue = choices.find((choice) => choice.id === id)?.value;
    character.choices[section] = newValue
      ? choices.map((choice: Choice) =>
          choice.id === id ? { ...choice, value: newValue } : choice,
        )
      : this.removeChildrenChoices(id, choices, oldValue);
  }

  private removeChildrenChoices(
    id: string,
    choices: Choice[],
    oldValue?: string,
  ) {
    if (oldValue === 'Humanoid') {
      return choices.filter(
        (choice) => !choice.id.includes('humanoid') && choice.id !== id,
      );
    }
    return choices.filter((choice: Choice) => choice.id !== id);
  }

  private findProficiencyKey(input: string): keyof Proficiencies | undefined {
    const keys: (keyof Proficiencies)[] = [
      'armor',
      'savingThrows',
      'skills',
      'tools',
      'weapons',
      'languages',
    ];
    return keys.find((key) => input.includes(key));
  }
}
