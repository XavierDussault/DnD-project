import { Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from '~dtos/requests/character/update-choice-request';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { Character, Choice, Proficiencies } from '../domain/character';
import {
  equalsSpell,
  findMaxSpellLevel,
  findReferenceSpell,
} from '~dtos/utils/spellsUtils';
import {
  CharacterClass,
  SubClass,
} from '~dtos/constants/classes/character-class';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { findReferenceSubClass } from '~dtos/constants/classes/utils/utils';
import { SubClassName } from '~dtos/enums/subclass-name';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';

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
    const isSpellChoice =
      newChoice.id.includes('spell.') &&
      !newChoice.id.includes(SubClassFeatureName.BONUS_CANTRIP);
    const isSubClass = newChoice.id.includes('subclass.');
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
      } else if (isSpellChoice) {
        if (newChoice.value) {
          character.spells = character.spells.filter(
            (spell) => !equalsSpell(spell, { name: existingChoice.value }),
          );

          character.spells.push(
            findReferenceSpell(newChoice.value as SpellName),
          );
        } else {
          character.spells = character.spells.filter(
            (spell) => !equalsSpell(spell, { name: existingChoice.value }),
          );
        }
      } else if (isSubClass) {
        const previousSubclass = findReferenceSubClass(
          existingChoice.value as SubClassName,
        );
        this.removeSubclassProficiencies(character, previousSubclass);

        character.choices.classSelection.forEach((choice) => {
          if (
            previousSubclass.features.some((feature) =>
              choice.id.includes(feature.name),
            )
          ) {
            const proficiencyKey = this.findProficiencyKey(choice.id);
            if (proficiencyKey) {
              this.proficiencyService.updateProficiencies(
                character,
                proficiencyKey,
                choice.value,
              );
            }
          }
          character.spells = character.spells.filter(
            (spell) => !equalsSpell(spell, { name: choice.value }),
          );
        });

        character.choices.classSelection =
          character.choices.classSelection.filter((choice) => {
            return !previousSubclass.features.some((feature) =>
              choice.id.includes(feature.name),
            );
          });

        if (newChoice.value) {
          const newsSubclass = findReferenceSubClass(
            newChoice.value as SubClassName,
          );
          this.addSubclassProficiencies(character, newsSubclass);
        }
      }
    } else if (newChoice.value) {
      character.choices[request.section].push(newChoice);

      if (proficiencyKey) {
        this.proficiencyService.addProficiency(
          character,
          proficiencyKey,
          newChoice.value,
        );
      } else if (isSpellChoice) {
        character.spells.push(findReferenceSpell(newChoice.value as SpellName));
      } else if (isSubClass) {
        const subclass = findReferenceSubClass(newChoice.value as SubClassName);
        this.addSubclassProficiencies(character, subclass);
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

    character.spells = character.spells.filter((spell) =>
      this.findHigherLevelSpells(
        referenceClass,
        newLevel,
        spell.name,
        spell.edition,
      ),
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

  private addSubclassProficiencies(character: Character, subclass: SubClass) {
    if (subclass.proficienciesUpgrades) {
      Object.entries(subclass.proficienciesUpgrades).forEach(
        ([key, proficiencies]) => {
          if (key !== 'skillsOptions') {
            proficiencies.forEach((proficiency) =>
              this.proficiencyService.addProficiency(
                character,
                key as keyof Proficiencies,
                proficiency.name ?? proficiency,
              ),
            );
          }
        },
      );
    }
  }
  private removeSubclassProficiencies(
    character: Character,
    subclass: SubClass,
  ) {
    if (subclass.proficienciesUpgrades) {
      Object.entries(subclass.proficienciesUpgrades).forEach(
        ([key, proficiencies]) => {
          if (key !== 'skillsOptions') {
            proficiencies.forEach((proficiency) =>
              this.proficiencyService.updateProficiencies(
                character,
                key as keyof Proficiencies,
                proficiency.name ?? proficiency,
              ),
            );
          }
        },
      );
    }
  }
}
