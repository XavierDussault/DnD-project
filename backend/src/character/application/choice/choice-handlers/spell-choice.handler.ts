import { Inject, Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { CharacterSpellService } from '../../classSelection/spells/character-spells.service';
import { equalsSpell, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';

@Injectable()
export class SpellChoiceHandler extends ChoiceHandler {
  constructor(
    @Inject(CharacterSpellService)
    private readonly spellService: CharacterSpellService,
  ) {
    super();
  }

  supports(request: UpdateChoiceRequest): boolean {
    return (
      request.id.includes('spell.') &&
      (Object.values(ClassFeatureName).some((featureName) =>
        request.id.includes(`.${featureName}.`),
      ) ||
        !Object.values(SubClassFeatureName).some((featureName) =>
          request.id.includes(`.${featureName}.`),
        ))
    );
  }

  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    if (existingChoice) {
      character.spells = this.spellService.removeSpell(
        character.spells,
        existingChoice.value as SpellName,
      );
      if (
        character.spellbook.find((spell) =>
          equalsSpell(
            spell,
            findReferenceSpell(existingChoice.value as SpellName),
          ),
        )
      ) {
        character.spellbook = this.spellService.removeSpell(
          character.spellbook,
          existingChoice.value as SpellName,
        );
      }
    }
    if (newChoice.value) {
      character.spells = this.spellService.addSpell(
        character.spells,
        newChoice.value as SpellName,
      );
    }
  }
}
