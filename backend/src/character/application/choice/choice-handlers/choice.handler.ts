import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';

export abstract class ChoiceHandler {
  abstract supports(request: UpdateChoiceRequest): boolean;
  abstract handle(
    character: Character,
    section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void;

  protected extractChoiceIndex(choiceId: string) {
    const parts = choiceId.split('.');
    return parts.slice(-2).map(Number);
  }
}
