import { Inject, Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { CharacterSpellService } from '../character-spells.service';
import { equalsSpell, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { FEATS } from '~dtos/constants/feats';

@Injectable()
export class SpellChoiceHandler implements ChoiceHandler {
  constructor(
    @Inject(CharacterSpellService)
    private readonly spellService: CharacterSpellService,
  ) {}

  supports(request: UpdateChoiceRequest): boolean {
    const parts = request.id.split('.');
    const lastTwo = parts.slice(-2).map(Number);

    return (
      request.id.includes('spell.') &&
      !request.id.includes(SubClassFeatureName.BONUS_CANTRIP) &&
      !request.id.includes(SubClassFeatureName.ADDITIONAL_MAGICAL_SECRETS) &&
      !lastTwo.some((n) => n > 0)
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
