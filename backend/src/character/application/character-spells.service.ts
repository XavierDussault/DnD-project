import { equalsSpell, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { Character } from '../domain/character';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { addOrUpdateItem, removeItem } from './character.utils';
import Spell from '~dtos/constants/spells/spell';

export class CharacterSpellService {
  addSpell(spellList: Spell[], spellName: SpellName) {
    return addOrUpdateItem(
      spellList,
      (spell) => spell.name === spellName,
      findReferenceSpell(spellName),
    );
  }

  removeSpell(spellList: Spell[], spellName: SpellName) {
    return removeItem(spellList, (spell) =>
      equalsSpell(spell, findReferenceSpell(spellName)),
    );
  }
}
