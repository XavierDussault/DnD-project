import { Injectable } from '@nestjs/common';
import {
  AbilityScores,
  Character,
  Choice,
  Choices,
  ClassLevel,
} from '../domain/character';
import { Ability } from '~dtos/enums/ability';
import {
  CharacterClass,
  Class,
  CLASSES,
  SubClass,
} from '~dtos/constants/classes/character-class';
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from '~dtos/utils/speciesUtils';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { FeatName } from '~dtos/enums/feat-name';
import {
  findReferenceClass,
  findReferenceSubClass,
} from '~dtos/utils/classNameUtils';
import { SubClassName } from '~dtos/enums/subclass-name';
import { DamageType } from '~dtos/enums/damage-type';
import { Condition } from '~dtos/enums/conditions';
import { getClassesAndSubclasses } from './character.utils';
import { getTotalAbilityScore } from '~dtos/constants/utils/classes-utils';
import { AbilityScore } from '~dtos/dto/character-dto';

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

  calculateAbilityScores(choices: Choices, abilityScores: AbilityScores) {
    const allChoices = [
      choices.background,
      choices.classSelection,
      choices.species,
    ].flat();

    return Object.values(Ability).reduce(
      (acc, ability) => {
        acc[ability] = {
          ...abilityScores[ability],
          bonus:
            abilityScores[ability].bonus +
            this.findAbilityImprovement(allChoices, ability),
        };

        return acc;
      },
      {} as Record<Ability, AbilityScore>,
    );
  }

  calculateSpeed(character: Character) {
    // TODO: handle unarmored monk speed
    const { parentSpecies, referenceSpecies } = findGlobalSpecies(
      character.species,
    );
    const speciesFeatures = mergeSpeciesFeatures(
      parentSpecies,
      referenceSpecies.name,
    );

    const fleetOfFootFeature = speciesFeatures.find(
      (feat) => feat.name === SpeciesFeatureName.FLEET_OF_FOOT,
    );
    let baseSpeed = fleetOfFootFeature?.speed ?? parentSpecies.speed;

    const hasMobileFeat = [
      character.choices.classSelection,
      character.choices.species,
    ]
      .flat()
      .some((choice) => choice.value.includes(FeatName.MOBILE));

    if (hasMobileFeat) {
      baseSpeed += 10;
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
          .filter((type) => Boolean(type)),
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
          ),
          this.mapClassesToResistancesAndImmunities(subClasses, attribute),
        ]
          .flat()
          .filter((type) => Boolean(type)),
      ),
    ) as DamageType[];
  }

  private findAbilityImprovement(choices: Choice[], ability: Ability) {
    return choices.reduce(
      (counter, choice) =>
        choice.id.includes('abilityScores.') && ability === choice.value
          ? counter + 1
          : counter,
      0,
    );
  }

  private findMatchingClass(classLevel: ClassLevel) {
    return CLASSES.find(
      (characterClass) => characterClass.type === classLevel.name,
    );
  }

  private mapClassesToResistancesAndImmunities(
    characterClasses: { characterClass: Class; level: number }[],
    attribute: 'conditionImmunity' | 'damageResistance' | 'damageImmunity',
  ): (DamageType | Condition)[] {
    return characterClasses
      .map(
        (characterClass) =>
          characterClass.characterClass[attribute]
            ?.filter((r) => r.level <= characterClass.level)
            .map((r) => r.types)
            .flat(),
      )
      .flat();
  }
}
