import { Inject, Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { CharacterProficiencyService } from '../../character-proficiencies.service';
import { SubClassName } from '~dtos/enums/subclass-name';
import {
  findReferenceClass,
  findReferenceSubClass,
} from '~dtos/utils/classNameUtils';

@Injectable()
export class SubclassChoiceHandler implements ChoiceHandler {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
  ) {}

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

      character.choices.classSelection =
        character.choices.classSelection.filter(
          (choice) =>
            !previousSubclass.features.some((feature) =>
              choice.id.includes(feature.name),
            ),
        );
    }

    if (newChoice.value) {
      const newSubclass = findReferenceSubClass(
        newChoice.value as SubClassName,
      );

      this.proficiencyService.addSubclassProficiencies(character, newSubclass);
    }
  }
}
