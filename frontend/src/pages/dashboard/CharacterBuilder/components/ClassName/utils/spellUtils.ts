import { SpellAttackSource } from "@/pages/dashboard/Characters/partials/actions/attackTable/SpellAttack";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { getFilteredSpells } from "~dtos/constants/spells/spell.options";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import {
  AbilityScores,
  Character,
  Choices,
  ClassLevel,
} from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { CharacterClass, SubClass } from "~dtos/types/character-class.type";
import Spell from "~dtos/types/spell.type";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import {
  equalsSpell,
  findMaxSpellLevel,
  findReferenceSpell,
} from "~dtos/utils/spellsUtils";

const SPELLCASTING_ABILITIES = new Set([
  Ability.CHARISMA,
  Ability.INTELLIGENCE,
  Ability.WISDOM,
]);

function countGrantedCantrips(characterClass?: CharacterClass | SubClass) {
  if (!characterClass || !("spellsUpgrades" in characterClass)) {
    return 0;
  }

  return (characterClass.spellsUpgrades ?? [])
    .filter(({ action }) => action === "learn")
    .flatMap(({ spells }) => spells)
    .filter((spellName) => findReferenceSpell(spellName)?.level === 0).length;
}

function getMaxCantrips(
  level: number,
  characterClass?: CharacterClass | SubClass,
  isSubclassCaster = false,
) {
  const cantripsColumn =
    characterClass?.table?.columns?.find(
      (column) => column.key === "cantrips",
    ) ?? undefined;
  if (!cantripsColumn) {
    return 0;
  }

  const cantripsKnown =
    (cantripsColumn.values[level - (isSubclassCaster ? 3 : 1)] as number) ?? 0;
  return Math.max(cantripsKnown - countGrantedCantrips(characterClass), 0);
}

function toAbilityArray(
  value: Ability | Ability[] | { or: Ability[] },
): Ability[] {
  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === "object" && value !== null && "or" in value) {
    return value.or;
  }
  return [value];
}

export function getSpellCastingAbility(
  characterClass?: CharacterClass | SubClass,
): Ability | undefined {
  if (!characterClass) {
    return undefined;
  }

  if (
    "spellCastingAbility" in characterClass &&
    characterClass.spellCastingAbility
  ) {
    return characterClass.spellCastingAbility;
  }

  if ("primaryAbility" in characterClass && characterClass.primaryAbility) {
    const candidates = toAbilityArray(characterClass.primaryAbility);
    return candidates.find((ability) => SPELLCASTING_ABILITIES.has(ability));
  }

  return undefined;
}

export function getSpellCastingModifier(
  abilityScores: AbilityScores,
  equippedItems: Inventory["items"],
  characterClass?: CharacterClass | SubClass,
) {
  const spellCastingAbility = getSpellCastingAbility(characterClass);
  return spellCastingAbility
    ? getAbilityScoreModifier(spellCastingAbility, abilityScores, equippedItems)
    : undefined;
}

function getMaxSpellsKnown(
  { name, level }: ClassLevel,
  abilityScores: AbilityScores,
  equippedItems: Inventory["items"],
  characterClass?: CharacterClass | SubClass,
  isSubclassCaster = false,
) {
  const spellKnowColumn =
    characterClass?.table?.columns?.find((column) => column.key === "spells") ??
    undefined;

  if (spellKnowColumn) {
    return (
      (spellKnowColumn.values[level - (isSubclassCaster ? 3 : 1)] as number) ??
      0
    );
  }

  const spellSlotsColumns = characterClass?.table?.spellsSlotsColumns;

  if (
    spellSlotsColumns?.length === 9 &&
    characterClass &&
    "type" in characterClass
  ) {
    const spellcastingMod =
      getSpellCastingModifier(abilityScores, equippedItems, characterClass) ??
      0;
    const modifierSpellCount = Math.max(spellcastingMod, 0);

    return modifierSpellCount + level;
  }

  if (name === ClassName.PALADIN) {
    const paladinSpellcastingMod = getAbilityScoreModifier(
      Ability.CHARISMA,
      abilityScores,
      equippedItems,
    );
    const modifierSpellCount = Math.max(paladinSpellcastingMod, 0);
    const spellCount = modifierSpellCount + Math.floor(level / 2);
    return spellCount > 0 ? spellCount : 1;
  }
  return 0;
}

export function getMaxSpellsToLearn(
  classLevel: ClassLevel,
  abilityScores: AbilityScores,
  equippedItems: Inventory["items"],
  subclass?: SubClass,
) {
  const referenceClass = findReferenceClass(
    classLevel.name,
    classLevel.edition,
  );
  const maxCantrips = Math.max(
    getMaxCantrips(classLevel.level, referenceClass),
    getMaxCantrips(classLevel.level, subclass, true),
  );
  const maxSpells = Math.max(
    getMaxSpellsKnown(classLevel, abilityScores, equippedItems, referenceClass),
    getMaxSpellsKnown(classLevel, abilityScores, equippedItems, subclass, true),
  );

  return { maxCantrips, maxSpells };
}

export function computeSubClassSpells(
  classLevel: ClassLevel,
  subClass?: SubClass,
  character?: Character,
) {
  const spellsUpgrades = subClass?.spellsUpgrades ?? [];

  const additionalCantrips =
    character?.choices.classSelection
      .filter((choice) => choice.id.includes(SubClassFeatureName.BONUS_CANTRIP))
      .map((choice) => findReferenceSpell(choice.value as SpellName))
      .filter((spell) => spell !== undefined) ?? [];

  const additionalSpells =
    character?.choices.classSelection
      .filter(
        (choice) =>
          choice.id.includes("spell.") &&
          !choice.id.includes(SubClassFeatureName.BONUS_CANTRIP),
      )
      .map((choice) => findReferenceSpell(choice.value as SpellName))
      .filter((spell) => spell !== undefined)
      .filter(
        (spell) =>
          !character.spells.some(({ spell: characterSpell }) =>
            equalsSpell(spell, characterSpell),
          ),
      ) ?? [];

  const learnedSpells = spellsUpgrades
    .filter(
      (upgrade) =>
        upgrade.action === "learn" && upgrade.level <= classLevel.level,
    )
    .flatMap((upgrade) =>
      upgrade.spells.map((spellName) => findReferenceSpell(spellName)),
    )
    .filter((spell) => spell !== undefined);

  const expendableSpells = spellsUpgrades
    .filter(
      (upgrade) =>
        upgrade.action === "expend" && upgrade.level <= classLevel.level,
    )
    .flatMap((upgrade) =>
      upgrade.spells.map((spellName) => findReferenceSpell(spellName)),
    )
    .filter((spell) => spell !== undefined);

  let subClassSpells: Spell[] = [];

  if (
    subClass?.name === SubClassName.ELDRITCH_KNIGHT ||
    subClass?.name === SubClassName.ARCANE_TRICKSTER
  ) {
    const maxSpellLevel = subClass
      ? findMaxSpellLevel(subClass, classLevel.level, true)
      : -1;

    subClassSpells = getFilteredSpells({
      className: subClass.spellCastingClass ?? classLevel.name,
      maxLevel: maxSpellLevel,
    });
  }

  return {
    learnedSpells,
    expendableSpells,
    additionalCantrips,
    additionalSpells,
    subClassSpells,
  };
}

export function resolveClassSpellCastingModifier(
  className: ClassName,
  choices: Choices,
  abilityScores: AbilityScores,
  equippedItems: Inventory["items"],
  edition = 2014,
) {
  const referenceClass = findReferenceClass(className, edition);
  const referenceSubClass = referenceClass?.subclasses?.find((subclass) =>
    choices.classSelection.some((choice) => choice.value === subclass.name),
  );

  const spellCastingModifier =
    getSpellCastingModifier(abilityScores, equippedItems, referenceClass) ??
    getSpellCastingModifier(abilityScores, equippedItems, referenceSubClass);

  return spellCastingModifier ?? 0;
}

export function sortSpellSourcesByName(
  spellSources: SpellAttackSource[],
  spellNames: Record<SpellName, string>,
) {
  return [...spellSources].sort((a, b) =>
    spellNames[a.spell.name].localeCompare(spellNames[b.spell.name]),
  );
}
