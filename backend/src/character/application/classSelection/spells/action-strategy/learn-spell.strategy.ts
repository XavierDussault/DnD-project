import { Inject, Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { UpdateSpellStrategy } from './update-spell.strategy';
import { SpellAction } from '~dtos/enums/requests/SpellAction';
import { SpellRequest } from 'src/character/api/requests/spell-request';
import { CharacterClassSelectionService } from '../../character-classSelection.service';

@Injectable()
export class LearnSpellStrategy implements UpdateSpellStrategy<SpellRequest> {
  action = SpellAction.LEARN;

  constructor(
    @Inject(CharacterClassSelectionService)
    private readonly classService: CharacterClassSelectionService,
  ) {}
  execute(character: Character, body: SpellRequest): void {
    this.classService.learnSpell(character, body);
  }
}
