import { Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';

@Injectable()
export class CharacteristicsChoiceHandler implements ChoiceHandler {
  supports(request: UpdateChoiceRequest): boolean {
    return request.id.includes('characteristics.');
  }

  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    _existingChoice?: Choice,
  ): void {
    character.characteristics[newChoice.id.replace('characteristics.', '')] =
      newChoice.value;
  }
}
