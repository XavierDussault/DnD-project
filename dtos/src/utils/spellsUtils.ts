import { CharacterClass } from "~dtos/constants/classes/character-class";
import {
  findReferenceClass,
  getAbilityScoreModifier,
} from "~dtos/constants/utils/classes-utils";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import Spell, { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { AbilityScores, ClassLevel } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";

const SPELLCASTING_ABILITIES = [
  Ability.CHARISMA,
  Ability.INTELLIGENCE,
  Ability.WISDOM,
];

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

export function filterWithLanguageQueryText(
  spell: Spell,
  spellNames: Record<SpellName, string>,
  query: string,
) {
  if (!query) {
    return true;
  }
  const localSpellName = spellNames[spell.name].toLocaleLowerCase();
  const formattedQuery = query.toLowerCase();
  if (localSpellName.includes(formattedQuery)) {
    return true;
  }
  const splittedSpellName = localSpellName.split(" ");
  const splittedChars = formattedQuery.split("");

  if (splittedSpellName.length >= splittedChars.length) {
    return splittedChars.length === 1
      ? splittedSpellName.some((word) =>
          word.startsWith(splittedChars[0] ?? ""),
        )
      : splittedSpellName.every((word, index) =>
          word.startsWith(splittedChars[index] ?? ""),
        );
  }

  return false;
}

export const equalsSpell = (
  a: Spell,
  b: Spell | { name: string; edition?: number },
) => a.name === b.name && a.edition === (b.edition ?? 2014);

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

export function getMaxSpellsToLearn(
  classLevel: ClassLevel,
  abilityScores: AbilityScores,
) {
  const referenceCLass = findReferenceClass(
    classLevel.name,
    classLevel.edition,
  );
  const maxCantrips = getMaxCantrips(classLevel.level, referenceCLass);
  const maxSpells = getMaxSpellsKnown(
    classLevel,
    abilityScores,
    referenceCLass,
  );

  return { maxCantrips, maxSpells };
}

function getMaxCantrips(level: number, characterClass?: CharacterClass) {
  const cantripsColumn =
    characterClass?.table?.columns?.find(
      (column) => column.key === "cantrips",
    ) ?? undefined;
  return cantripsColumn ? (cantripsColumn.values[level - 1] as number) ?? 0 : 0;
}

function getMaxSpellsKnown(
  { name, level }: ClassLevel,
  abilityScores: AbilityScores,
  characterClass?: CharacterClass,
) {
  const spellKnowColumn =
    characterClass?.table?.columns?.find((column) => column.key === "spells") ??
    undefined;

  if (spellKnowColumn) {
    return (spellKnowColumn.values[level - 1] as number) ?? 0;
  }

  const spellSlotsColumns = characterClass?.table?.spellsSlotsColumns;

  if (spellSlotsColumns?.length === 9) {
    const spellCasingAbility = Array.isArray(characterClass?.primaryAbility)
      ? characterClass?.primaryAbility.find((ability) =>
          SPELLCASTING_ABILITIES.includes(ability),
        )
      : (characterClass?.primaryAbility as Ability);

    const spellcastingMod = spellCasingAbility
      ? getAbilityScoreModifier(Ability.CHARISMA, abilityScores)
      : 0;
    const modifierSpellCount = spellcastingMod >= 0 ? spellcastingMod : 0;

    return modifierSpellCount + level;
  }

  if (name === ClassName.PALADIN) {
    const paladinSpellcastingMod = getAbilityScoreModifier(
      Ability.CHARISMA,
      abilityScores,
    );
    const modifierSpellCount =
      paladinSpellcastingMod >= 0 ? paladinSpellcastingMod : 0;
    const spellCount = modifierSpellCount + Math.floor(level / 2);
    return spellCount > 0 ? spellCount : 1;
  }
  return 0;
}
