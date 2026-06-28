import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import Spell from '~dtos/types/spell.type';
import { equalsSpell, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { addOrUpdateItem, removeItem } from '../../character.utils';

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
