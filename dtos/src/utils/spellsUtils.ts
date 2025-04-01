import { CharacterClass } from "~dtos/constants/classes/character-class";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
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
      ?.values[currentLevel - 1] as number) ?? 0
  );
}

export const filterHigherLevels = (spell: Spell, maxLevel: number): boolean =>
  spell.level <= maxLevel;

export const filterPreciseLevelsSpells = (spell: Spell, levels: number[]) =>
  levels.includes(spell.level);

export const filterSpellClass = (spell: Spell, className: ClassName) =>
  spell.available.includes(className);

export const equalsSpell = (
  a: Spell,
  b: Spell | { name: string; edition?: number },
) => a.name === b.name && a.edition === b.edition;

export function sortSpells(
  spells: Spell[],
  spellNames: Record<SpellName, string>,
  characterSpells: Spell[],
) {
  return spells.sort((a, b) => {
    const aIsChosen = characterSpells.some((spell) => equalsSpell(spell, a));
    const bIsChosen = characterSpells.some((spell) => equalsSpell(spell, b));

    if (aIsChosen !== bIsChosen) {
      return aIsChosen ? -1 : 1;
    }

    return a.level === b.level
      ? spellNames[a.name].localeCompare(spellNames[b.name])
      : a.level - b.level;
  });
}

export function findReferenceSpell(name: SpellName, edition?: number) {
  return ALL_SPELLS.find((spell) =>
    equalsSpell(spell, edition ? { name, edition } : { name }),
  );
}
