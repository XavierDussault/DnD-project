import { Injectable } from '@nestjs/common';
import { TOOLS_2014 } from '~dtos/constants/equipment/tool';
import { FEATS_2014 } from '~dtos/constants/feats-2014';
import { Skill, SKILLS } from '~dtos/constants/skills';
import { Ability } from '~dtos/enums/ability';
import { ArmorType } from '~dtos/enums/armor-type';
import {
  WeaponCategory,
  WeaponGroupName,
} from '~dtos/enums/equipment/weapon-classification';
import { ALL_LANGUAGES, Language } from '~dtos/enums/languages/languages';
import { SubClassName } from '~dtos/enums/subclass-name';
import { Background } from '~dtos/types/background.type';
import {
  CharacterClass,
  ProficienciesOptions,
  SubClass,
} from '~dtos/types/character-class.type';
import { Specie, SpecieCore } from '~dtos/types/species.type';
import { Tool } from '~dtos/types/tool.type';
import { findReferenceBackground } from '~dtos/utils/backgroundUtils';
import {
  findReferenceClass,
  findReferenceSubClass,
} from '~dtos/utils/classNameUtils';
import { getGrantedClassProficiencies } from '~dtos/utils/classProficiencyUtils';
import {
  findGlobalSpecies,
  getReferenceFeat,
  mergeSpeciesFeatures,
} from '~dtos/utils/speciesUtils';
import {
  Character,
  Choice,
  Choices,
  Proficiencies,
} from '../domain/character';

type ProficiencyKey = keyof Proficiencies;
type ProficiencyTypes =
  | ArmorType
  | WeaponCategory
  | WeaponGroupName
  | Tool
  | Language
  | Ability
  | Skill;
@Injectable()
export class CharacterProficiencyService {
  private readonly PROFICIENCY_KEYS: ProficiencyKey[] = [
    'armor',
    'weapons',
    'tools',
    'languages',
    'savingThrows',
    'skills',
  ];

  private readonly PROFICIENCY_SOURCES = {
    armor: Object.values(ArmorType),
    weapons: [
      ...Object.values(WeaponCategory),
      ...Object.values(WeaponGroupName),
    ],
    tools: TOOLS_2014,
    languages: ALL_LANGUAGES,
    savingThrows: Object.values(Ability),
    skills: SKILLS,
  };

  updateProficiencies(
    character: Character,
    key: ProficiencyKey,
    oldValue: string,
    newValue?: string,
  ) {
    const proficiencyList = this.getProficiencyMap(character)[key];

    const preservedProficiencies = this.getPreservedProficiencies(
      character,
      key,
    );

    if (preservedProficiencies.has(oldValue) && newValue) {
      this.addProficiency(character, key, newValue);
    } else {
      character.proficiencies[key] = newValue
        ? proficiencyList.map((item) =>
            this.matchProficiencyValue(item, oldValue)
              ? this.getSourceProficiency(key, newValue)
              : item,
          )
        : proficiencyList.filter(
            (item) => this.getProficiencyValue(item) !== oldValue,
          );
    }
  }

  addProficiency(character: Character, key: ProficiencyKey, value: string) {
    const proficiency = this.getSourceProficiency(key, value);

    if (proficiency) {
      const targetArray = this.getProficiencyMap(character)[key];

      if (targetArray && !targetArray.includes(proficiency as never)) {
        targetArray.push(proficiency as never);
      }
    }
  }

  findProficiencyKey(input: string): ProficiencyKey | undefined {
    return this.PROFICIENCY_KEYS.find((key) => input.includes(key));
  }

  addClassProficiencies(character: Character, referenceClass: CharacterClass) {
    const grantedProficiencies = getGrantedClassProficiencies(
      character.classes,
      referenceClass,
    );

    this.PROFICIENCY_KEYS.forEach((key) => {
      const classProficiencies = grantedProficiencies[key];

      if (Array.isArray(classProficiencies)) {
        classProficiencies.forEach((item) => {
          this.addProficiency(character, key, this.getProficiencyValue(item));
        });
      }
    });
  }

  clearClassProficiencies(
    character: Character,
    referenceClass: CharacterClass,
    removedChoices: Choice[],
  ) {
    const subclassChoice = removedChoices.find(({ id }) =>
      id.includes('subclass'),
    );

    if (subclassChoice) {
      const previousSubclass = findReferenceSubClass(
        subclassChoice.value as SubClassName,
        referenceClass.edition,
      );
      this.removeSubclassProficiencies(character, previousSubclass);
    }
    this.removeProficienciesFromSource(referenceClass.proficiencies, character);
    this.removeChoicesProficiencies(character, removedChoices);
  }

  addClassLevelProficiencies(
    character: Character,
    referenceClass: CharacterClass,
    newLevel: number,
  ) {
    referenceClass.proficienciesUpgrades?.forEach((upgrade) => {
      if (upgrade.level <= newLevel) {
        this.PROFICIENCY_KEYS.forEach((key) => {
          if (Array.isArray(upgrade.upgrades[key])) {
            upgrade.upgrades[key].forEach((prof) =>
              this.addProficiency(character, key, prof),
            );
          }
        });
      }
    });
  }

  removeHigherLevelProficiencies(
    character: Character,
    referenceClass: CharacterClass,
    newLevel: number,
  ) {
    referenceClass.proficienciesUpgrades?.forEach((upgrade) => {
      if (upgrade.level > newLevel) {
        this.removeProficienciesFromSource(upgrade.upgrades, character);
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
      oldReference?.name,
    );
    const newSpeciesFeatures = mergeSpeciesFeatures(
      parentSpecies,
      referenceSpecies.name,
    );

    const oldProficiencies = oldSpeciesFeatures.flatMap((feat) =>
      this.PROFICIENCY_KEYS.flatMap((key) => feat[key]?.proficiencie ?? []),
    );

    this.removeProficienciesFromSource(
      [oldProficiencies, oldParent?.languages.proficiencie ?? []].flat(),
      character,
      'species',
    );

    this.removeSectionChoices(character, 'species');

    this.PROFICIENCY_KEYS.forEach((key) => {
      const allProficiencies = [
        ...(parentSpecies[key]?.proficiencie ?? []),
        ...newSpeciesFeatures.flatMap((feat) => feat[key]?.proficiencie ?? []),
      ];
      const current = this.getProficiencyMap(character)[key];

      allProficiencies.forEach((prof) => {
        const profValue = this.getProficiencyValue(prof);
        if (
          !current.some(
            (p: ProficiencyTypes) => this.getProficiencyValue(p) === profValue,
          )
        ) {
          current.push(prof as never);
        }
      });
    });
  }

  addSubclassProficiencies(character: Character, subclass: SubClass) {
    if (!subclass.proficienciesUpgrades) {
      return;
    }

    Object.entries(subclass.proficienciesUpgrades).forEach(
      ([key, proficiencies]) => {
        if (Array.isArray(proficiencies)) {
          proficiencies.forEach((proficiency) => {
            this.addProficiency(
              character,
              key as ProficiencyKey,
              this.getProficiencyValue(proficiency),
            );
          });
        }
      },
    );
  }

  removeSubclassProficiencies(character: Character, subclass: SubClass) {
    if (!subclass.proficienciesUpgrades) {
      return;
    }

    this.removeProficienciesFromSource(
      subclass.proficienciesUpgrades,
      character,
    );
  }

  addBackgroundProficiencies(character: Character, background: Background) {
    if (!background) {
      return;
    }

    background.skills.proficiencie.forEach((skill) => {
      this.addProficiency(character, 'skills', this.getProficiencyValue(skill));
    });

    background.tools?.proficiencie?.forEach((tool) => {
      this.addProficiency(character, 'tools', this.getProficiencyValue(tool));
    });
  }

  removeBackgroundProficiencies(character: Character, background: Background) {
    if (!background) {
      return;
    }

    this.removeProficienciesFromSource(
      [
        background.skills.proficiencie,
        background.tools?.proficiencie ?? [],
      ].flat(),
      character,
    );

    this.removeSectionChoices(character, 'background');
  }

  clearFeatArmorProficiencies(
    character: Character,
    section: keyof Choices | undefined,
    armor: ArmorType[],
  ) {
    const key: ProficiencyKey = 'armor';
    const preserved = this.getPreservedProficiencies(
      character,
      'armor',
      section,
    );

    armor.forEach((a) => {
      const value = this.getProficiencyValue(this.getSourceProficiency(key, a));

      if (value && !preserved.has(value)) {
        character.proficiencies[key] = this.getProficiencyMap(character)[
          key
        ].filter((prof) => this.getProficiencyValue(prof) !== value);
      }
    });
  }

  clearFeatProficiencies(character: Character, section: keyof Choices) {
    const featChoices = character.choices[section].filter((choice) =>
      FEATS_2014.some((feat) => choice.id.includes(feat.name)),
    );

    for (const key of this.PROFICIENCY_KEYS) {
      const preserved = this.getPreservedProficiencies(character, key, section);
      for (const choice of featChoices) {
        const value = this.getProficiencyValue(
          this.getSourceProficiency(key, choice.value),
        );

        if (value && !preserved.has(value)) {
          character.proficiencies[key] = this.getProficiencyMap(character)[
            key
          ].filter(
            (prof) => this.getProficiencyValue(prof) !== value,
          ) as never[];
        }
      }
    }
  }

  private getProficiencyMap(character: Character) {
    return {
      armor: character.proficiencies.armor,
      weapons: character.proficiencies.weapons,
      tools: character.proficiencies.tools,
      languages: character.proficiencies.languages,
      savingThrows: character.proficiencies.savingThrows,
      skills: character.proficiencies.skills,
    } satisfies Record<ProficiencyKey, unknown[]>;
  }

  private matchProficiencyValue(
    item: ProficiencyTypes,
    value: string,
  ): boolean {
    return this.getProficiencyValue(item) === value;
  }

  private getProficiencyValue(item: ProficiencyTypes): string {
    return typeof item === 'object' && 'name' in item ? item.name : item;
  }

  private getSourceProficiency(key: ProficiencyKey, value: string) {
    return this.PROFICIENCY_SOURCES[key].find((item) =>
      this.matchProficiencyValue(item, value),
    );
  }

  private getPreservedProficiencies(
    character: Character,
    key: ProficiencyKey,
    excludedSection?: keyof Choices,
  ): Set<string> {
    const includeSection = (section: keyof Choices) =>
      section !== excludedSection;

    const otherChoices = [
      includeSection('classSelection') ? character.choices.classSelection : [],
      includeSection('background') ? character.choices.background : [],
      includeSection('species') ? character.choices.species : [],
    ].flat();

    const referenceClasses = character.classes.map((classLevel) =>
      findReferenceClass(classLevel.name, classLevel.edition),
    );

    const referenceBackground = findReferenceBackground(
      character.background.feature,
    );
    const { referenceSpecies, parentSpecies } = findGlobalSpecies(
      character.species,
    );
    const speciesFeatures = mergeSpeciesFeatures(
      parentSpecies,
      referenceSpecies?.name,
    );

    const fromChoices = otherChoices
      .filter((choice) => this.findProficiencyKey(choice.id) === key)
      .map((choice) =>
        this.getProficiencyValue(this.getSourceProficiency(key, choice.value)),
      );

    const fromClasses = includeSection('classSelection')
      ? referenceClasses.flatMap<ProficiencyTypes>((characterClass) => {
          const granted = getGrantedClassProficiencies(
            character.classes,
            characterClass,
          )[key];
          return Array.isArray(granted) ? granted : [];
        })
      : [];

    const fromBackground = includeSection('background')
      ? referenceBackground?.[key]?.proficiencie ?? []
      : [];

    const fromSpecies = includeSection('species')
      ? parentSpecies?.[key]?.proficiencie ?? []
      : [];

    const fromSpeciesFeatures = includeSection('species')
      ? speciesFeatures.flatMap((feat) => feat[key]?.proficiencie ?? [])
      : [];

    const fromAdditionalFeats =
      key === 'armor'
        ? character.additionalFeats.flatMap(
            (featName) => getReferenceFeat(featName)?.armor ?? [],
          )
        : [];

    const all = [
      fromChoices,
      fromClasses,
      fromBackground,
      fromSpecies,
      fromSpeciesFeatures,
      fromAdditionalFeats,
    ].flat();

    return new Set(all.map((item) => this.getProficiencyValue(item)));
  }

  private removeProficienciesFromSource(
    source: Partial<ProficienciesOptions> | ProficiencyTypes[],
    character: Character,
    preservedFrom?: keyof Choices,
  ) {
    this.PROFICIENCY_KEYS.forEach((key) => {
      const current = this.getProficiencyMap(character)[key];

      const preservedValues = this.getPreservedProficiencies(
        character,
        key,
        preservedFrom,
      );

      let sourceProficiencies: ProficiencyTypes[] = [];
      if (Array.isArray(source)) {
        sourceProficiencies = source;
      } else if (Array.isArray(source[key])) {
        sourceProficiencies = source[key];
      }

      const filtered = current.filter(
        (item) =>
          !sourceProficiencies.some(
            (prof) =>
              this.getProficiencyValue(prof) ===
                this.getProficiencyValue(item) &&
              !preservedValues.has(this.getProficiencyValue(item)),
          ),
      );

      (character.proficiencies[key] as typeof filtered) = filtered;
    });
  }

  private removeSectionChoices(character: Character, section: keyof Choices) {
    this.removeChoicesProficiencies(
      character,
      character.choices[section],
      section,
    );
  }

  private removeChoicesProficiencies(
    character: Character,
    choices: Choice[],
    excludedSection?: keyof Choices,
  ) {
    choices.forEach((choice) => {
      const key = this.findProficiencyKey(choice.id);

      if (key) {
        const preservedValues = this.getPreservedProficiencies(
          character,
          key,
          excludedSection,
        );
        if (!preservedValues.has(choice.value)) {
          this.updateProficiencies(character, key, choice.value);
        }
      }
    });
  }
}
