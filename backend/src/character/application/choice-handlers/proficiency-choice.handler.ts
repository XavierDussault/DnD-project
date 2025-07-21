import { Inject, Injectable } from '@nestjs/common';
import { Character, Choice, Choices } from '../../domain/character';
import { UpdateChoiceRequest } from '../../api/requests/update-choice-request';
import { ChoiceHandler } from './choice.handler';
import { CharacterProficiencyService } from '../character-proficiencies.service';

@Injectable()
export class ProficiencyChoiceHandler implements ChoiceHandler {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
  ) {}

  supports(request: UpdateChoiceRequest): boolean {
    return this.proficiencyService.findProficiencyKey(request.id) !== undefined;
  }

  handle(
    character: Character,
    section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    const proficiencyKey = this.proficiencyService.findProficiencyKey(
      newChoice.id,
    );
    if (!proficiencyKey) {
      return;
    }

    if (existingChoice) {
      this.proficiencyService.updateProficiencies(
        character,
        proficiencyKey,
        existingChoice.value,
        newChoice.value,
      );
    } else if (newChoice.value) {
      character.choices[section].push(newChoice);
      this.proficiencyService.addProficiency(
        character,
        proficiencyKey,
        newChoice.value,
      );
    }
  }
}
