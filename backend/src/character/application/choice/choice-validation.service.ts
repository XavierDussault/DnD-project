import { Inject, Injectable } from '@nestjs/common';
import { Character, Choices, Choice } from 'src/character/domain/character';
import { ClassName } from '~dtos/enums/class-name';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { ELDRITCH_INVOCATIONS } from '~dtos/enums/eldritch-invocation/eldritch-invocation';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { ELEMENT_DISCIPLINES } from '~dtos/enums/four-elements-disciplines/four-elements-disciplines';
import { FEATS } from '~dtos/constants/feats';
import { FeatChoiceHandler } from './choice-handlers/feats-choice.handler';
import { getReferenceClass } from '../character.utils';

@Injectable()
export class ChoiceValidationService {
  constructor(
    @Inject(FeatChoiceHandler)
    private readonly featChoiceHandler: FeatChoiceHandler,
  ) {}

  removeInvalidChoices(character: Character) {
    const { matchingClass } = getReferenceClass(character, ClassName.MONK);

    this.clearFeatChoices(character, 'classSelection');
    this.clearFeatChoices(character, 'species');

    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => {
        return (
          this.meetsEldritchInvocationConditions(character, choice) &&
          this.meetsElementalDisciplineConditions(
            choice,
            matchingClass?.level,
          ) &&
          this.meetsFeatConditions(character, choice)
        );
      },
    );
    character.choices.species = character.choices.species.filter((choice) => {
      return this.meetsFeatConditions(character, choice);
    });
  }

  private meetsEldritchInvocationConditions(
    character: Character,
    choice: Choice,
  ): boolean {
    if (!choice.id.includes(ClassFeatureName.ELDRITCH_INVOCATIONS)) {
      return true;
    }

    const chosenInvocations = ELDRITCH_INVOCATIONS.find(
      (invocation) => invocation.name === choice.value,
    );

    return (
      chosenInvocations.prerequisities === undefined ||
      chosenInvocations.prerequisities({
        ...character,
        name: character.name ?? '',
        hitDice: [],
      })
    );
  }

  private meetsElementalDisciplineConditions(
    choice: Choice,
    newLevel: number,
  ): boolean {
    if (!choice.id.includes(SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS)) {
      return true;
    }

    const chosenDiscipline = ELEMENT_DISCIPLINES.find(
      (discipline) => discipline.name === choice.value,
    );

    return (
      chosenDiscipline.level === undefined || chosenDiscipline.level <= newLevel
    );
  }

  private meetsFeatConditions(character: Character, choice: Choice): boolean {
    if (!choice.id.includes('feats.')) {
      return true;
    }

    const referenceFeat = FEATS.find((feat) => feat.name === choice.value);

    return (
      !referenceFeat.prerequesite ||
      referenceFeat.prerequesite.condition({
        ...character,
        name: character.name ?? '',
        hitDice: [],
      })
    );
  }

  private clearFeatChoices(character: Character, section: keyof Choices) {
    character.choices[section].forEach((choice) => {
      if (!this.meetsFeatConditions(character, choice)) {
        this.featChoiceHandler.handle(
          character,
          section,
          { ...choice, value: '' },
          choice,
        );
      }
    });
  }
}
