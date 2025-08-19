import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choices, Choice } from 'src/character/domain/character';
import { ChoiceHandler } from './choice.handler';
import { Injectable } from '@nestjs/common';
import { AbilityGenerationMethod } from '~dtos/enums/ability-generation-method';
import { Ability } from '~dtos/enums/ability';

@Injectable()
export class AbilityGenerationChoiceHandler implements ChoiceHandler {
  supports(request: UpdateChoiceRequest): boolean {
    return request.type === 'generationMethod';
  }
  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    _existingChoice?: Choice,
  ): void {
    character.abilityGenerationMethod =
      newChoice.value as AbilityGenerationMethod;

    Object.values(Ability).forEach((ability) => {
      character.abilityScores[ability] = {
        ...character.abilityScores[ability],
        baseScore: newChoice.value ? null : 8,
      };
    });

    character.choices.abilityScores = character.choices.abilityScores.filter(
      (choice) => choice.id.includes('abilityGenerationMethod'),
    );
  }
}
