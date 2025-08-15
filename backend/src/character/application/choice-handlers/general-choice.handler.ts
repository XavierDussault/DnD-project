import { Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { DRACONIC_ANCESTRIES } from '~dtos/enums/draconic-ancestry/draconicAncestry';

@Injectable()
export class GeneralChoiceHandler implements ChoiceHandler {
  supports(request: UpdateChoiceRequest): boolean {
    return request.id.includes('dragonColor') && request.section === 'species';
  }

  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    const ancestry = DRACONIC_ANCESTRIES.find(
      (a) => a.color === newChoice.value,
    );
    const previousAncestry = DRACONIC_ANCESTRIES.find(
      (a) => a.color === existingChoice?.value,
    );

    if (previousAncestry) {
      character.damageResistance = character.damageResistance.filter(
        (r) => r !== previousAncestry.damageType,
      );
    }

    if (ancestry && !character.damageResistance.includes(ancestry.damageType)) {
      character.damageResistance.push(ancestry.damageType);
    }
  }
}
