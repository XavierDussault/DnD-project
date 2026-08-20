import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { ClassName } from '~dtos/enums/class-name';
import Spell from '~dtos/types/spell.type';
import { equalsSpell, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { addOrUpdateItem, removeItem } from '../../character.utils';

export class CharacterSpellService {
  addSpell(
    spellList: { spell: Spell; className: ClassName }[],
    spellName: SpellName,
    classsName: ClassName,
  ) {
    return addOrUpdateItem(
      spellList,
      ({ spell, className }) =>
        spell.name === spellName && className === classsName,
      {
        spell: findReferenceSpell(spellName),
        className: classsName,
      },
    );
  }

  removeSpell(
    spellList: { spell: Spell; className: ClassName }[],
    spellName: SpellName,
    characterClass: ClassName,
  ) {
    return removeItem(
      spellList,
      ({ spell, className }) =>
        equalsSpell(spell, findReferenceSpell(spellName)) &&
        className === characterClass,
    );
  }
}
