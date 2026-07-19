import { Injectable } from '@nestjs/common';
import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { CharacterSheetDto } from '../dtos/characterSheet.dto';

@Injectable()
export class CharacterSheetAssembler {
  toDto(characterSheet: CharacterSheet) {
    return new CharacterSheetDto(
      characterSheet.id,
      characterSheet.characterId,
      characterSheet.heroicInspiration,
      characterSheet.hitPoints,
      characterSheet.speeds,
      characterSheet.initiative,
      characterSheet.armorClass,
      characterSheet.defenses,
      characterSheet.conditions,
      characterSheet.savingThrows,
      characterSheet.senses,
      characterSheet.skills,
      characterSheet.proficiencies,
    );
  }
}
