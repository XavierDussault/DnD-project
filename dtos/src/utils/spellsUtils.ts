import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { ClassName } from "~dtos/enums/class-name";
import { Class } from "~dtos/types/character-class.type";
import Spell from "~dtos/types/spell.type";

export function findMaxSpellLevel(
  characterClass: Class,
  currentLevel: number,
  isSubclassCaster = false,
) {
  if ("type" in characterClass && characterClass.type === ClassName.WARLOCK) {
    return (
      (characterClass.table?.columns?.find(
        (column) => column.key === "slotLevel",
      )?.values[currentLevel - 1] as number) ?? 0
    );
  }

  const spellSlotTable = characterClass.table?.spellsSlotsColumns;

  if (spellSlotTable) {
    const unavailableSpellSlot = spellSlotTable?.findIndex(
      (slots) => slots.values[currentLevel - (isSubclassCaster ? 3 : 1)] === 0,
    );

    return unavailableSpellSlot === -1
      ? spellSlotTable.length
      : unavailableSpellSlot;
  }
  return 0;
}

export function filterHigherLevels(spell: Spell, maxLevel?: number): boolean {
  return !maxLevel || spell.level <= maxLevel;
}

export function filterPreciseLevelsSpells(
  spell: Spell,
  levels?: number[],
): boolean {
  return !levels || levels.includes(spell.level);
}

export function filterSpellClass(spell: Spell, className?: ClassName): boolean {
  return !className || spell.available.includes(className);
}

export function equalsSpell(
  a: Spell,
  b: Spell | { name: string; edition?: number },
): boolean {
  return a.name === b.name && a.edition === (b.edition ?? 2014);
}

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

export function findReferenceSpell(name: SpellName, edition = 2014) {
  return ALL_SPELLS.find((spell) => equalsSpell(spell, { name, edition }));
}
