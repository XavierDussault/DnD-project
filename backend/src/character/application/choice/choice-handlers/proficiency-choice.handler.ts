import { Inject, Injectable } from '@nestjs/common';
import { Character, Choice, Choices } from '../../../domain/character';
import { UpdateChoiceRequest } from '../../../api/requests/update-choice-request';
import { ChoiceHandler } from './choice.handler';
import { CharacterProficiencyService } from '../../character-proficiencies.service';

@Injectable()
export class ProficiencyChoiceHandler extends ChoiceHandler {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
  ) {
    super();
  }

  supports(request: UpdateChoiceRequest): boolean {
    return this.proficiencyService.findProficiencyKey(request.id) !== undefined;
  }

  handle(
    character: Character,
    _section: keyof Choices,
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
      this.proficiencyService.addProficiency(
        character,
        proficiencyKey,
        newChoice.value,
      );
    }
  }
}
