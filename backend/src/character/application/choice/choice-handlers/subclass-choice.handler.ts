import { Inject, Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { CharacterProficiencyService } from '../../character-proficiencies.service';
import { SubClassName } from '~dtos/enums/subclass-name';
import { findReferenceSubClass } from '~dtos/utils/classNameUtils';

@Injectable()
export class SubclassChoiceHandler extends ChoiceHandler {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
  ) {
    super();
  }

  supports(request: UpdateChoiceRequest): boolean {
    return request.id.includes('subclass.');
  }

  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    if (existingChoice) {
      const previousSubclass = findReferenceSubClass(
        existingChoice.value as SubClassName,
      );

      this.proficiencyService.removeSubclassProficiencies(
        character,
        previousSubclass,
      );

      const isPreviousSubclassChoice = ({ id }: Choice) =>
        previousSubclass.features.some(({ name }) => id.includes(name));
      const removedChoices = character.choices.classSelection.filter(
        isPreviousSubclassChoice,
      );

      character.choices.classSelection =
        character.choices.classSelection.filter(
          (choice) => !isPreviousSubclassChoice(choice),
        );

      this.removeChoicesProficiencies(character, removedChoices);
    }

    if (newChoice.value) {
      const newSubclass = findReferenceSubClass(
        newChoice.value as SubClassName,
      );

      this.proficiencyService.addSubclassProficiencies(character, newSubclass);
    }
  }

  private removeChoicesProficiencies(character: Character, choices: Choice[]) {
    choices.forEach(({ id, value }) => {
      const proficiencyKey = this.proficiencyService.findProficiencyKey(id);
      if (proficiencyKey) {
        this.proficiencyService.updateProficiencies(
          character,
          proficiencyKey,
          value,
        );
      }
    });
  }
}
