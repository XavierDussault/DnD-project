import { Character } from 'src/character/domain/character';
import { SpellAction } from '~dtos/enums/requests/SpellAction';

export interface UpdateSpellStrategy<T> {
  action: SpellAction;
  execute(character: Character, body: T): void;
}
