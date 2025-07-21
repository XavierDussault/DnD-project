import { Injectable } from '@nestjs/common';
import { Character } from '../domain/character';
import { UpdateCharacteristicsRequest } from '../api/requests/update-characteristics-request';
import { UpdateNotesRequest } from '../api/requests/update-notes-request';
@Injectable()
export class CharacterBackgroundService {
  async updateCharacteristics(
    character: Character,
    request: UpdateCharacteristicsRequest,
  ) {
    character.characteristics = { ...character.characteristics, ...request };
  }

  async updateNotes(character: Character, request: UpdateNotesRequest) {
    character.notes = { ...character.notes, ...request };
  }
}
