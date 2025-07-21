import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { ChoiceHandler } from './choice.handler';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { Inject, Injectable } from '@nestjs/common';
import { findReferenceBackground } from '~dtos/utils/backgroundUtils';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { CharacterProficiencyService } from '../character-proficiencies.service';
import { Skill } from '~dtos/constants/skills';
import { Tool } from '~dtos/enums/tools/tool';
import { Background } from '~dtos/constants/background/background';

@Injectable()
export class BackgroundChoiceHandler implements ChoiceHandler {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
  ) {}

  supports(request: UpdateChoiceRequest): boolean {
    return request.type === 'background';
  }

  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    const referenceBackground = findReferenceBackground(
      newChoice.value as BackgroundName,
    );

    if (existingChoice) {
      const previousBackground = findReferenceBackground(
        existingChoice.value as BackgroundName,
      );
      this.proficiencyService.removeBackgroundProficiencies(
        character,
        previousBackground,
      );

      character.choices.background = character.choices.background.filter(
        (choice) => !choice.id.includes('background.'),
      );
    }
    if (newChoice.value) {
      this.proficiencyService.addBackgroundProficiencies(
        character,
        referenceBackground,
      );
    }
    character.background.feature = referenceBackground
      ? referenceBackground.name
      : null;
    character.background.characteristics = referenceBackground
      ? referenceBackground.name
      : null;
  }
}
