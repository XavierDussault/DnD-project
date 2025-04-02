import { Injectable } from '@nestjs/common';
import { CharacterDto } from '../dtos/character.dto';
import { Character, ClassLevel } from 'src/character/domain/character';
import { PreferenceOptions } from '~dtos/dto/character-dto';
import { CLASSES } from '~dtos/constants/classes/character-class';
import { xpTable } from '~dtos/constants/xp-table';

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
      this.mapPreferences(character.preferences),
      character.healthPoints,
      this.getHitDice(character.classes),
      character.choices,
      character.proficiencies,
      character.spells,
      character.abilityScores,
      character.species,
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
}
