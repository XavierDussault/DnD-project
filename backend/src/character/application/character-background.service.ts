import { Injectable } from '@nestjs/common';
import { UpdateAppearanceRequest } from '~dtos/requests/character/update-appearance-request';
import { UpdateCharacteristicsRequest } from '../api/requests/update-characteristics-request';
import { UpdateNotesRequest } from '../api/requests/update-notes-request';
import { Character } from '../domain/character';
@Injectable()
export class CharacterBackgroundService {
  updateCharacteristics(
    character: Character,
    request: UpdateCharacteristicsRequest,
  ) {
    character.characteristics = { ...character.characteristics, ...request };
  }

  updateNotes(character: Character, request: UpdateNotesRequest) {
    character.notes = { ...character.notes, ...request };
  }

  updateAppearance(character: Character, request: UpdateAppearanceRequest) {
    character.appearance = request.appearance;
  }
}
