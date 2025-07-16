import { Injectable } from '@nestjs/common';
import {
  CharacterClass,
  ProficienciesOptions,
} from '~dtos/constants/classes/character-class';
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
import { Specie, SpecieCore } from '~dtos/constants/species/species';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { ProficienciesSelection } from '~dtos/constants/proficienciesSelection';
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from '~dtos/utils/speciesUtils';
import { AbilityScores } from '@prisma/client';

@Injectable()
export class CharacterProficiencyService {
  PROFICIENCY_KEYS = [
    'armor',
    'weapons',
    'languages',
    'savingThrows',
    'skills',
    'tools',
  ];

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
    const otherSectionsChoices = [
      character.choices.background,
      character.choices.species,
    ].flat();

    Object.keys(referenceClass.proficiencies).forEach((key) => {
      character.proficiencies[key] = character.proficiencies[key].filter(
        (proficiency: ProficienciesOptions) => {
          if (
            Array.isArray(referenceClass.proficiencies[key]) &&
            !otherSectionsChoices.some((choice) =>
              proficiency[key].includes(choice.value),
            )
          ) {
            return !referenceClass.proficiencies[key].includes(proficiency);
          } else if (
            !Array.isArray(referenceClass.proficiencies[key]) &&
            !otherSectionsChoices.some((choice) =>
              proficiency[key].types.includes(choice.value),
            )
          ) {
            return referenceClass.proficiencies[key].types.includes(
              proficiency as unknown as Tool,
            );
          }
        },
      );
    });

    character.choices.classSelection.forEach((choice) => {
      const proficiencyKey = this.findProficiencyKey(choice.id);
      if (proficiencyKey) {
        this.updateProficiencies(character, proficiencyKey, choice.value);
      }
    });
  }

  updateSpeciesProficiencies(
    character: Character,
    referenceSpecies: SpecieCore,
    parentSpecies: Specie,
  ) {
    const { referenceSpecies: oldReference, parentSpecies: oldParent } =
      findGlobalSpecies(character.species);

    const oldSpeciesFeatures = mergeSpeciesFeatures(
      oldParent,
      oldReference.name,
    );

    const newSpeciesFeatures = mergeSpeciesFeatures(
      parentSpecies,
      referenceSpecies.name,
    );

    oldSpeciesFeatures.forEach((feat) => {
      this.PROFICIENCY_KEYS.forEach((key) => {
        const proficienciesSelection: ProficienciesSelection = feat[key];
        const featureProficiencies = proficienciesSelection?.proficiencie ?? [];
        const parentProficiencies = oldParent[key]?.proficiencie ?? [];

        const toRemove = [...featureProficiencies, ...parentProficiencies];

        character.proficiencies[key] = character.proficiencies[key].filter(
          (proficiency) => !toRemove.includes(proficiency),
        );
      });
    });

    this.PROFICIENCY_KEYS.forEach((key) => {
      const merged = parentSpecies[key]?.proficiencie
        ? [...parentSpecies[key].proficiencie]
        : [];

      newSpeciesFeatures.forEach((feat) => {
        const proficienciesSelection: ProficienciesSelection = feat[key];
        if (proficienciesSelection) {
          merged.push(...proficienciesSelection.proficiencie);
        }
      });

      const unique = Array.from(
        new Map(
          merged.map((item) => [item?.name ?? item?.type ?? item, item]),
        ).values(),
      );

      character.proficiencies[key] = unique;
    });

    character.proficiencies.languages = Array.from(
      new Map(
        character.proficiencies.languages.map((item) => [
          item?.name ?? item,
          item,
        ]),
      ).values(),
    );

    const fleetOfFootFeature = newSpeciesFeatures.find(
      (feat) => feat.name === SpeciesFeatureName.FLEET_OF_FOOT,
    );

    const darkvisionFeature = newSpeciesFeatures.reduce(
      (max, feat) =>
        feat.darkvision &&
        (typeof max?.darkvision !== 'number' ||
          feat.darkvision > (max.darkvision ?? 0))
          ? feat
          : max,
      undefined as (typeof newSpeciesFeatures)[number] | undefined,
    );

    character.speed = fleetOfFootFeature
      ? fleetOfFootFeature.speed
      : parentSpecies.speed;
    character.size = parentSpecies.size;
    character.darkvision = darkvisionFeature?.darkvision ?? 0;
    character.conditionAdvantage = newSpeciesFeatures.flatMap(
      (feat) => feat.conditionAdvantage ?? [],
    );
    character.damageResistance = newSpeciesFeatures.flatMap(
      (feat) => feat.damageResistance ?? [],
    );

    const abilityScores: AbilityScores = {
      Strength: 10,
      Dexterity: 10,
      Constitution: 10,
      Intelligence: 10,
      Wisdom: 10,
      Charisma: 10,
    };

    newSpeciesFeatures
      .flatMap((feat) => feat.abilityIncrease ?? [])
      .forEach((inc) => {
        inc.abilities.forEach((ability) => {
          abilityScores[ability] = (abilityScores[ability] ?? 10) + inc.score;
        });
      });

    character.abilityScores = abilityScores;
  }
}
