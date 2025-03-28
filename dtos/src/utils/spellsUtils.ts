import { CharacterClass } from "~dtos/constants/classes/character-class";
import Spell, { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { ClassName } from "~dtos/enums/class-name";

export function findMaxSpellLevel(
  characterClass: CharacterClass,
  currentLevel: number,
) {
  if (characterClass.type !== ClassName.WARLOCK) {
    const spellSlotTable = characterClass.table?.spellsSlotsColumns;
    if (spellSlotTable) {
      const unavailableSpellSlot = spellSlotTable?.findIndex(
        (slots) => slots.values[currentLevel - 1] === 0,
      );
      return unavailableSpellSlot && unavailableSpellSlot !== -1
        ? unavailableSpellSlot
        : spellSlotTable.length;
    }
    return 0;
  }
  return (
    (characterClass.table?.columns?.find((column) => column.key === "slotLevel")
      ?.values[currentLevel] as number) ?? 0
  );
}

export const orderSpellsByName = (spells: Spell[]) =>
  spells.sort((a, b) => (b.name > a.name ? -1 : 1));

export const filterHigherLevels = (spell: Spell, maxLevel: number): boolean =>
  spell.level <= maxLevel;

export const filterPreciseLevelsSpells = (spell: Spell, levels: number[]) =>
  levels.includes(spell.level);

export const filterSpellClass = (spell: Spell, className: ClassName) =>
  spell.available.includes(className);
