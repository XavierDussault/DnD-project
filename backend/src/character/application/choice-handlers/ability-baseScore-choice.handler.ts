import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choices, Choice } from 'src/character/domain/character';
import { ChoiceHandler } from './choice.handler';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AbilityBaseScoreChoiceHandler implements ChoiceHandler {
  supports(request: UpdateChoiceRequest): boolean {
    return request.type === 'baseScore';
  }
  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    _existingChoice?: Choice,
  ): void {
    const [_, ability, __] = newChoice.id.split('.');

    character.abilityScores[ability].baseScore = newChoice.value
      ? parseInt(newChoice.value, 10)
      : null;
  }
}
