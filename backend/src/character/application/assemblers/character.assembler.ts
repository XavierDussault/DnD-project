import { Injectable } from '@nestjs/common';
import { CharacterDto } from '../dtos/character.dto';
import { Character } from 'src/character/domain/character';
import { PreferenceOptions } from '~dtos/dto/character-dto';

@Injectable()
export class CharacterAssembler {
  toDto(character: Character) {
    const levelInfo = this.getLevelInfo(character.xp);

    return new CharacterDto(
      character.id,
      character.name,
      levelInfo.level,
      character.classNames,
      this.mapPreferences(character.preferences),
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
    const xpTable = [
      0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000,
      120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000,
    ];

    let level = 20; // Niveau maximum par défaut
    for (let i = 0; i < xpTable.length; i++) {
      if (xp >= xpTable[i]) {
        level = i + 1;
        break;
      }
    }

    const proficiencyBonus = Math.ceil(level / 4) + 1;
    return { level, proficiencyBonus };
  }
}
