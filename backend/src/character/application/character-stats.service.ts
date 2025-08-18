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
        acc[ability] =
          (abilityScores[ability as keyof AbilityScores] || 0) +
          this.findAbilityImprovement(allChoices, ability);
        return acc;
      },
      {} as Record<Ability, number>,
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

  getClassDamageTypeModifiers(
    character: Character,
    attribute: 'damageResistance' | 'damageImmunity',
  ) {
    const characterClasses: {
      characterClass: CharacterClass;
      level: number;
    }[] = character.classes.map((characterClass) => ({
      characterClass: findReferenceClass(
        characterClass.name,
        characterClass.edition,
      ),
      level: characterClass.level,
    }));

    const subClasses: {
      characterClass: Class;
      level: number;
    }[] = character.choices.classSelection
      .filter((choice) => choice.id.includes('subclass.'))
      .map((choice) => {
        const parentCharacterClass = characterClasses.find((characterClass) =>
          characterClass.characterClass.subclasses.some(
            (subclass) => subclass.name === choice.value,
          ),
        );

        return {
          characterClass: findReferenceSubClass(
            choice.value as SubClassName,
            parentCharacterClass.characterClass.edition,
          ),
          level: parentCharacterClass.level,
        };
      });

    return Array.from(
      new Set(
        [
          this.mapClassesToDamageTypeModifier(characterClasses, attribute),
          this.mapClassesToDamageTypeModifier(subClasses, attribute),
        ]
          .flat()
          .filter((type) => Boolean(type)),
      ),
    );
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

  private mapClassesToDamageTypeModifier(
    characterClasses: {
      characterClass: Class;
      level: number;
    }[],
    attribute: 'damageResistance' | 'damageImmunity',
  ) {
    return characterClasses
      .map(
        (characterClass) =>
          characterClass.characterClass[attribute]
            ?.filter((r) => r.level <= characterClass.level)
            .flatMap((r) => r.types),
      )
      .flat();
  }
}
