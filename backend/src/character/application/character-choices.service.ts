import { Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from '~dtos/requests/character/update-choice-request';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { Character, Choice, Proficiencies } from '../domain/character';
import { findMaxSpellLevel, findReferenceSpell } from '~dtos/utils/spellsUtils';
import {
  CharacterClass,
  SubClass,
} from '~dtos/constants/classes/character-class';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { findReferenceSubClass } from '~dtos/constants/utils/classes-utils';
import { SubClassName } from '~dtos/enums/subclass-name';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { removeItem } from './character.utils';
import { findReferenceBackground } from '~dtos/utils/backgroundUtils';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { Skill } from '~dtos/constants/skills';
import { Tool } from '~dtos/enums/tools/tool';
import { Background } from '~dtos/constants/background/background';
import { Choices } from '~dtos/dto/character-dto';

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

    const existingChoice: Choice | undefined = character.choices[
      request.section
    ].find((choice: Choice) => choice.id === newChoice.id);

    this.handleProficiencyChoice(character, existingChoice, newChoice, request);

    const isSpellChoice =
      newChoice.id.includes('spell.') &&
      !newChoice.id.includes(SubClassFeatureName.BONUS_CANTRIP);

    if (request.type === 'background') {
      this.handleBackgroundChoice(character, existingChoice, newChoice);
    } else if (isSpellChoice) {
      this.handleSpellChoice(character, existingChoice, newChoice);
    } else if (newChoice.id.includes('subclass.')) {
      this.handleSubclassChoice(character, existingChoice, newChoice);
    } else if (newChoice.id.includes('characteristics.')) {
      character.characteristics[newChoice.id.replace('characteristics.', '')] =
        newChoice.value;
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

  private handleProficiencyChoice(
    character: Character,
    existingChoice: Choice,
    newChoice: Choice,
    request: UpdateChoiceRequest,
  ) {
    const proficiencyKey = this.findProficiencyKey(request.id);

    if (existingChoice) {
      this.updateChoices(character, request, existingChoice.value);

      if (proficiencyKey) {
        this.proficiencyService.updateProficiencies(
          character,
          proficiencyKey,
          existingChoice.value,
          request.value,
        );
      }
    } else if (newChoice.value) {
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

  private handleSpellChoice(
    character: Character,
    existingChoice: Choice,
    newChoice: Choice,
  ) {
    if (existingChoice) {
      character.spells = removeItem(
        character.spells,
        (spell) => spell.name === existingChoice.value,
      );
    } else if (newChoice.value) {
      character.spells.push(findReferenceSpell(newChoice.value as SpellName));
    }
  }

  private handleSubclassChoice(
    character: Character,
    existingChoice: Choice,
    newChoice: Choice,
  ) {
    if (existingChoice) {
      const previousSubclass = findReferenceSubClass(
        existingChoice.value as SubClassName,
      );

      this.removeSubclassProficiencies(character, previousSubclass);
      character.choices.classSelection =
        character.choices.classSelection.filter(
          (choice) =>
            !previousSubclass.features.some((feature) =>
              choice.id.includes(feature.name),
            ),
        );
    }
    if (newChoice.value) {
      const newSubclass = findReferenceSubClass(
        newChoice.value as SubClassName,
      );
      this.addSubclassProficiencies(character, newSubclass);
    }
  }

  private handleBackgroundChoice(
    character: Character,
    existingChoice: Choice,
    newChoice: Choice,
  ) {
    const referenceBackground = findReferenceBackground(
      newChoice.value as BackgroundName,
    );

    if (existingChoice) {
      const previousBackground = findReferenceBackground(
        existingChoice.value as BackgroundName,
      );
      this.removeBackgroundProficiencies(character, previousBackground);
    }
    if (newChoice.value) {
      (referenceBackground.skills.proficiencie as Skill[]).forEach((skill) => {
        if (!character.proficiencies.skills.includes(skill)) {
          character.proficiencies.skills.push(skill);
        }
      });

      (
        (referenceBackground.tools
          ? referenceBackground.tools.proficiencie
          : []) as Tool[]
      ).forEach((tool) => {
        if (!character.proficiencies.tools.includes(tool)) {
          character.proficiencies.tools.push(tool);
        }
      });
    }
    character.background.feature = referenceBackground
      ? referenceBackground.name
      : null;
    character.background.characteristics = referenceBackground
      ? referenceBackground.name
      : null;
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
          if (key !== 'skills') {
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
          if (key !== 'skills') {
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

  private removeBackgroundProficiencies(
    character: Character,
    background: Background,
  ) {
    const otherSectionsChoices = [
      character.choices.classSelection,
      character.choices.species,
    ].flat();

    character.proficiencies.skills = character.proficiencies.skills.filter(
      (skill) =>
        !background.skills.proficiencie.includes(skill) ||
        otherSectionsChoices.some((choice) => choice.value === skill.name),
    );
    character.proficiencies.tools = character.proficiencies.tools.filter(
      (tool) =>
        (!background.tools?.proficiencie.includes(tool) &&
          !character.choices.background.some((choice) =>
            choice.id.includes('.tools'),
          )) ||
        otherSectionsChoices.some((choice) => choice.value === tool.name),
    );
    character.proficiencies.languages =
      character.proficiencies.languages.filter(
        () =>
          !character.choices.background.some((choice) =>
            choice.id.includes('.language'),
          ),
      );

    character.choices.background = character.choices.background.filter(
      (choice) => !choice.id.includes('background.'),
    );
  }
}
