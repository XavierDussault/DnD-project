import { Injectable } from '@nestjs/common';
import { CLASSES } from '~dtos/constants/classes/character-class';
import { AbilityScore } from '~dtos/dto/character-dto';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { FeatName } from '~dtos/enums/feat-name';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { Class } from '~dtos/types/character-class.type';
import DamageTypeDefense from '~dtos/types/damage-type-defense.type';
import { getAbilityBonuses } from '~dtos/utils/abilityBonusUtils';
import { getClassesAndSubclasses } from '~dtos/utils/classNameUtils';
import {
  getAbilityMaxScore,
  getChosenOptionSkills,
} from '~dtos/utils/optionEffectsUtils';
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from '~dtos/utils/speciesUtils';
import { Character, ClassLevel, Proficiencies } from '../domain/character';

@Injectable()
export class CharacterStatsService {
  getHitDice(classes: ClassLevel[]): string[] {
    return classes
      .map((classLevel) => {
        const matchingClass = this.findMatchingClass(classLevel);
        return matchingClass
          ? `${classLevel.level}d${this.findMatchingClass(classLevel).hitDie}`
          : undefined;
      })
      .filter((hitDie) => hitDie !== undefined);
  }

  calculateAbilityScores(character: Character): Record<Ability, AbilityScore> {
    const bonuses = getAbilityBonuses(character);

    return Object.fromEntries(
      Object.values(Ability).map((ability) => [
        ability,
        {
          ...character.abilityScores[ability],
          bonus: bonuses[ability],
          maxScore: getAbilityMaxScore(character, ability),
        },
      ]),
    ) as Record<Ability, AbilityScore>;
  }

  calculateSpeed(character: Character) {
    const { parentSpecies, referenceSpecies } = findGlobalSpecies(
      character.species,
    );
    const speciesFeatures = mergeSpeciesFeatures(
      parentSpecies,
      referenceSpecies?.name,
    );

    const fleetOfFootFeature = speciesFeatures.find(
      (feat) => feat.name === SpeciesFeatureName.FLEET_OF_FOOT,
    );
    let baseSpeed = fleetOfFootFeature?.speed ?? parentSpecies?.speed;

    const hasMobileFeat =
      [character.choices.classSelection, character.choices.species]
        .flat()
        .some((choice) => choice.value.includes(FeatName.MOBILE)) ||
      character.additionalFeats.includes(FeatName.MOBILE);

    if (hasMobileFeat) {
      baseSpeed = {
        Walking: baseSpeed.Walking + 10,
        Climbing: baseSpeed.Climbing + 10,
        Swimming: baseSpeed.Swimming + 10,
        Flying: baseSpeed.Flying + 10,
        Burrowing: baseSpeed.Burrowing + 10,
      };
    }
    return baseSpeed;
  }

  getClassConditionModifiers(character: Character): Condition[] {
    const { characterClasses, subClasses } = getClassesAndSubclasses(character);

    return Array.from(
      new Set(
        [
          this.mapClassesToResistancesAndImmunities(
            characterClasses,
            'conditionImmunity',
          ),
          this.mapClassesToResistancesAndImmunities(
            subClasses,
            'conditionImmunity',
          ),
        ]
          .flat()
          .filter(Boolean),
      ),
    ) as Condition[];
  }

  getClassDamageTypeModifiers(
    character: Character,
    attribute: 'damageResistance' | 'damageImmunity',
  ): DamageType[] {
    const { characterClasses, subClasses } = getClassesAndSubclasses(character);

    return Array.from(
      new Set(
        [
          this.mapClassesToResistancesAndImmunities(
            characterClasses,
            attribute,
          ) as DamageTypeDefense[],
          this.mapClassesToResistancesAndImmunities(
            subClasses,
            attribute,
          ) as DamageTypeDefense[],
        ]
          .flat()
          .filter(Boolean)
          .map((dr) => dr.type),
      ),
    ) as DamageType[];
  }

  getProficiencies(character: Character): Proficiencies {
    const { skills } = character.proficiencies;
    const optionSkills = getChosenOptionSkills(character).filter(
      ({ name }) => !skills.some((skill) => skill.name === name),
    );

    return { ...character.proficiencies, skills: [...skills, ...optionSkills] };
  }

  private findMatchingClass(classLevel: ClassLevel) {
    return CLASSES.find(
      (characterClass) => characterClass.type === classLevel.name,
    );
  }

  private mapClassesToResistancesAndImmunities(
    characterClasses: { characterClass?: Class; level?: number }[],
    attribute: 'conditionImmunity' | 'damageResistance' | 'damageImmunity',
  ): (DamageTypeDefense | Condition)[] {
    return characterClasses.flatMap(
      (characterClass) =>
        characterClass.characterClass?.[attribute]
          ?.filter((r) => (characterClass.level ?? 0) >= r.level)
          .map((r) => r.types)
          .flat(),
    );
  }
}
