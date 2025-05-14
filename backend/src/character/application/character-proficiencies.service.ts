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

    const mergeProficiencies = <T>(
      characterProficiencies: T[],
      classProficiencies: T[] | { types: T[]; maxOptions: number },
    ): T[] => {
      if (Array.isArray(classProficiencies)) {
        return [...characterProficiencies, ...classProficiencies];
      }
      return characterProficiencies;
    };

    character.proficiencies = {
      ...character.proficiencies,
      armor: mergeProficiencies(
        character.proficiencies.armor,
        referenceClass.proficiencies.armor,
      ),
      weapons: mergeProficiencies(
        character.proficiencies.weapons,
        referenceClass.proficiencies.weapons,
      ),
      savingThrows: mergeProficiencies(
        character.proficiencies.savingThrows,
        referenceClass.proficiencies.savingThrows,
      ),
      tools: mergeProficiencies(
        character.proficiencies.tools,
        referenceClass.proficiencies.tools,
      ),
      skills: character.proficiencies.skills,
    };
  }

  clearClassProficiencies(
    character: Character,
    referenceClass: CharacterClass,
  ) {
    Object.keys(referenceClass.proficiencies).forEach((key) => {
      character.proficiencies[key] = character.proficiencies[key].filter(
        (proficiency) => {
          if (Array.isArray(referenceClass.proficiencies[key])) {
            return !referenceClass.proficiencies[key].includes(proficiency);
          }
          return (
            referenceClass.proficiencies.tools as {
              types: Tool[];
              maxOptions: number;
            }
          ).types.includes(proficiency as unknown as Tool);
        },
      );
    });

    character.proficiencies.tools = character.proficiencies.tools.filter(
      (tools) => {
        if (Array.isArray(referenceClass.proficiencies.tools)) {
          return !referenceClass.proficiencies.tools.includes(tools);
        }
        return referenceClass.proficiencies.tools.types.includes(tools);
      },
    );

    character.choices.classSelection.forEach((choice) => {
      const proficiencyKey = this.findProficiencyKey(choice.id);
      if (proficiencyKey) {
        this.updateProficiencies(character, proficiencyKey, choice.value);
      }
    });
  }
}
