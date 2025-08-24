import { Inject, Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { ChoiceValidationService } from '../choice-validation.service';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { FeatChoiceHandler } from './feats-choice.handler';

@Injectable()
export class AbilityImprovementChoiceHandler implements ChoiceHandler {
  constructor(
    @Inject(ChoiceValidationService)
    private readonly choiceValidationService: ChoiceValidationService,
    @Inject(FeatChoiceHandler)
    private readonly featChoiceHandler: FeatChoiceHandler,
  ) {}

  supports(request: UpdateChoiceRequest): boolean {
    return request.type.includes(ClassFeatureName.ABILITY_SCORE_IMPROVEMENT);
  }

  handle(
    character: Character,
    section: keyof Choices,
    newChoice: Choice,
    _existingChoice?: Choice,
  ): void {
    character.choices[section].forEach((choice) => {
      this.featChoiceHandler.handle(
        character,
        section,
        { ...choice, value: '' },
        choice,
      );
    });

    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => choice.id === newChoice.id,
    );
  }
}
