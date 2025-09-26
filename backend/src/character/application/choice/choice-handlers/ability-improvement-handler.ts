import { Inject, Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { ChoiceValidationService } from '../choice-validation.service';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { FeatChoiceHandler } from './feats-choice.handler';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';

@Injectable()
export class AbilityImprovementChoiceHandler extends ChoiceHandler {
  constructor(
    @Inject(ChoiceValidationService)
    private readonly choiceValidationService: ChoiceValidationService,
    @Inject(FeatChoiceHandler)
    private readonly featChoiceHandler: FeatChoiceHandler,
  ) {
    super();
  }

  supports(request: UpdateChoiceRequest): boolean {
    return request.type.includes(ClassFeatureName.ABILITY_SCORE_IMPROVEMENT);
  }

  handle(
    character: Character,
    section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    character.choices[section].forEach((choice) => {
      if (
        this.isCurrentAbilityImprovementSubChoice(newChoice, choice) &&
        existingChoice?.value === SpeciesFeatureName.FEAT
      ) {
        this.featChoiceHandler.handle(
          character,
          section,
          { ...choice, value: '' },
          choice,
        );
      }
    });

    character.choices[section] = character.choices[section].filter(
      (choice) =>
        choice.id === newChoice.id ||
        !this.isCurrentAbilityImprovementSubChoice(newChoice, choice),
    );

    this.choiceValidationService.removeInvalidChoices(character);
  }

  private isCurrentAbilityImprovementSubChoice(
    newChoice: Choice,
    currentChoice: Choice,
  ): boolean {
    const [_, className, featureName] = newChoice.id.split('.');
    const [__, choiceClass, choiceFeature] = currentChoice.id.split('.');

    return (
      className === choiceClass &&
      featureName === choiceFeature &&
      newChoice.level === currentChoice.level
    );
  }
}
