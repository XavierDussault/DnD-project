import { Injectable } from '@nestjs/common';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { Skill, SKILLS } from '~dtos/constants/skills';
import { Ability } from '~dtos/enums/ability';
import { ArmorType } from '~dtos/enums/armor-type';
import { ALL_LANGUAGES, Language } from '~dtos/enums/languages/languages';
import { ALL_TOOLS, Tool } from '~dtos/enums/tools/tool';
import {
  WeaponCategory,
  WeaponGroup,
} from '~dtos/enums/weapons/weapon-classification';
import { Character, Proficiencies } from '../domain/character';

@Injectable()
export class CharacterProficiencyService {
  updateProficiencies(
    character: Character,
    key: string,
    oldValue: string,
    newValue?: string,
  ) {
    const sources = {
      tools: ALL_TOOLS,
      skills: SKILLS,
      languages: ALL_LANGUAGES,
    };
    const source = sources[key] || null;

    const proficiencyList = character.proficiencies[key];

    if (source) {
      character.proficiencies[key] = newValue
        ? proficiencyList.map((item) =>
            item.name === oldValue
              ? source.find(
                  (proficiency: Skill | Tool | Language) =>
                    proficiency.name === newValue,
                )
              : item,
          )
        : proficiencyList.filter((item) => item.name !== oldValue);
    } else {
      character.proficiencies[key] = newValue
        ? proficiencyList.map((item) => (item === oldValue ? newValue : item))
        : proficiencyList.filter((item) => item !== oldValue);
    }
  }

  addProficiency(character: Character, key: string, value: string) {
    const sources = {
      tools: ALL_TOOLS,
      skills: SKILLS,
      languages: ALL_LANGUAGES,
    };
    const source = sources[key] || null;

    if (source) {
      const proficiency = source.find((item) => item.name === value);
      if (proficiency) {
        character.proficiencies[key].push(proficiency);
      }
    } else {
      character.proficiencies[key].push(
        value as ArmorType | Ability | WeaponCategory | WeaponGroup,
      );
    }
  }

  findProficiencyKey(input: string) {
    const keys = Object.keys({
      armor: [],
      savingThrows: [],
      skills: [],
      tools: [],
      weapons: [],
      languages: [],
    } as Proficiencies) as (keyof Proficiencies)[];

    return keys.find((key) => input.includes(key));
  }

  addClassProficiencies(character: Character, referenceClass: CharacterClass) {
    // TODO comprendre la logique de multiclass

    character.proficiencies = {
      ...character.proficiencies,
      armor: [
        ...character.proficiencies.armor,
        ...referenceClass.proficiencies.armor,
      ],
      weapons: [
        ...character.proficiencies.weapons,
        ...referenceClass.proficiencies.weapons,
      ],
      savingThrows: [
        ...character.proficiencies.savingThrows,
        ...referenceClass.proficiencies.saves,
      ],
      tools: Array.isArray(referenceClass.proficiencies.tools)
        ? [
            ...character.proficiencies.tools,
            ...referenceClass.proficiencies.tools,
          ]
        : character.proficiencies.tools,
      skills: character.proficiencies.skills,
    };
  }

  clearClassProficiencies(
    character: Character,
    referenceClass: CharacterClass,
  ) {
    character.proficiencies.armor = character.proficiencies.armor.filter(
      (armor) => !referenceClass.proficiencies.armor.includes(armor),
    );
    character.proficiencies.weapons = character.proficiencies.weapons.filter(
      (weapons) => !referenceClass.proficiencies.weapons.includes(weapons),
    );
    character.proficiencies.tools = character.proficiencies.tools.filter(
      (tools) => {
        if (Array.isArray(referenceClass.proficiencies.tools)) {
          return !referenceClass.proficiencies.tools.includes(tools);
        }
        return referenceClass.proficiencies.tools.types.includes(tools);
      },
    );
    character.proficiencies.savingThrows =
      character.proficiencies.savingThrows.filter(
        (savingThrows) =>
          !referenceClass.proficiencies.saves.includes(savingThrows),
      );
    character.proficiencies.skills = character.proficiencies.skills.filter(
      (skills) =>
        !referenceClass.proficiencies.skillsOptions.types.includes(skills),
    );

    character.choices.classSelection.forEach((choice) => {
      const proficiencyKey = this.findProficiencyKey(choice.id);
      if (proficiencyKey) {
        this.updateProficiencies(character, proficiencyKey, choice.value);
      }
    });
  }
}
