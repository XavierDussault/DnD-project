import { Inject, Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { UpdateSpellStrategy } from './update-spell.strategy';
import { SpellRequest } from 'src/character/api/requests/spell-request';
import { CharacterClassSelectionService } from '../../character-classSelection.service';
import { SpellAction } from '~dtos/enums/requests/SpellAction';

@Injectable()
export class RemoveSpellStrategy implements UpdateSpellStrategy<SpellRequest> {
  action = SpellAction.REMOVE;

  constructor(
    @Inject(CharacterClassSelectionService)
    private readonly classService: CharacterClassSelectionService,
  ) {}
  execute(character: Character, body: SpellRequest): void {
    this.classService.removeSpell(character, body);
  }
}
