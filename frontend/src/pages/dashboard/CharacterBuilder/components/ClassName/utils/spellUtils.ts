import {
  CharacterClass,
  SubClass,
} from "~dtos/constants/classes/character-class";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import { getAbilityScoreModifier } from "~dtos/constants/utils/classes-utils";
import { AbilityScores, ClassLevel } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";

const SPELLCASTING_ABILITIES = [
  Ability.CHARISMA,
  Ability.INTELLIGENCE,
  Ability.WISDOM,
];

function getMaxCantrips(
  level: number,
  characterClass?: CharacterClass | SubClass,
  isSubclassCaster = false,
) {
  const cantripsColumn =
    characterClass?.table?.columns?.find(
      (column) => column.key === "cantrips",
    ) ?? undefined;
  return cantripsColumn
    ? (cantripsColumn.values[level - (isSubclassCaster ? 3 : 1)] as number) ?? 0
    : 0;
}

function getMaxSpellsKnown(
  { name, level }: ClassLevel,
  abilityScores: AbilityScores,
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

export function getMaxSpellsToLearn(
  classLevel: ClassLevel,
  abilityScores: AbilityScores,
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
    getMaxSpellsKnown(classLevel, abilityScores, referenceClass),
    getMaxSpellsKnown(classLevel, abilityScores, subclass, true),
  );

  return { maxCantrips, maxSpells };
}
