import { Injectable } from '@nestjs/common';
import { CharacterDto } from '../dtos/character.dto';
import {
  AbilityScores,
  Character,
  Choice,
  Choices,
  ClassLevel,
} from 'src/character/domain/character';
import { PreferenceOptions } from '~dtos/dto/character-dto';
import { CLASSES } from '~dtos/constants/classes/character-class';
import { xpTable } from '~dtos/constants/xp-table';
import { Ability } from '~dtos/enums/ability';

@Injectable()
export class CharacterAssembler {
  toDto(character: Character) {
    const levelInfo = this.getLevelInfo(character.xp);

    return new CharacterDto(
      character.id,
      character.name,
      character.xp,
      levelInfo.level,
      character.classes.map((classLevel) => ({
        ...classLevel,
      })),
      character.background,
      character.characteristics,
      character.notes,
      this.mapPreferences(character.preferences),
      character.healthPoints,
      this.getHitDice(character.classes),
      character.choices,
      character.proficiencies,
      character.spells,
      character.spellbook,
      this.calculateAbilityScores(character.choices, character.abilityScores),
      character.darkvision,
      character.conditionAdvantage,
      character.damageResistance,
      character.species,
      character.speed,
      character.size,
    );
  }

  toDtos(characters: Character[]) {
    return characters.map((character) => this.toDto(character));
  }

  mapPreferences(preferences: PreferenceOptions) {
    return {
      advancementType: preferences.advancementType,
      hitPointType: preferences.hitPointType,
      encumbranceType: preferences.encumbranceType,
      coinWeight: preferences.coinWeight,
    } satisfies PreferenceOptions;
  }

  getLevelInfo(xp: number) {
    let level = 20;

    for (let i = 0; i < xpTable.length; i += 1) {
      if (xp >= xpTable[i]) {
        level = i + 1;
      }
    }

    const proficiencyBonus = Math.ceil(level / 4) + 1;
    return { level, proficiencyBonus };
  }

  private getHitDice(classes: ClassLevel[]): string[] {
    return classes.map((classLevel) => {
      return `${classLevel.level}d${this.findMatchingClass(classLevel).hitDie}`;
    });
  }

  private findMatchingClass(classLevel: ClassLevel) {
    return CLASSES.find(
      (characterClass) => characterClass.type === classLevel.name,
    );
  }

  private calculateAbilityScores(
    choices: Choices,
    abilityScores: AbilityScores,
  ) {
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
}
