import { Injectable } from '@nestjs/common';
import { XP_TABLE } from '~dtos/constants/xp-table';
import {
  AbilityScores,
  Choice,
  Choices,
  ClassLevel,
} from '../domain/character';
import { Ability } from '~dtos/enums/ability';
import { CLASSES } from '~dtos/constants/classes/character-class';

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
}
