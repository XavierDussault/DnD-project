import { equalsSpell, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { Character } from '../domain/character';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { addOrUpdateItem, removeItem } from './character.utils';

export class CharacterSpellService {
  addSpell(character: Character, spellName: SpellName) {
    character.spells = addOrUpdateItem(
      character.spells,
      (spell) => spell.name === spellName,
      findReferenceSpell(spellName),
    );
  }

  removeSpell(character: Character, spellName: SpellName) {
    character.spells = removeItem(character.spells, (spell) =>
      equalsSpell(spell, findReferenceSpell(spellName)),
    );
  }
}
