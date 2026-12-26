import { FULLCASTER_SPELL_SLOTS } from "~dtos/constants/classes/spellSlots";
import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { getClassesAndSubclasses, getReferenceClass } from "./classNameUtils";

const FULL_CASTERS = new Set([
  ClassName.BARD,
  ClassName.CLERIC,
  ClassName.DRUID,
  ClassName.SORCERER,
  ClassName.WIZARD,
]);
const HALF_CASTERS_ROUND_DOWN = new Set([ClassName.PALADIN, ClassName.RANGER]);
const HALF_CASTERS_ROUND_UP = new Set([ClassName.ARTIFICER]);
const THIRD_CASTER_SUBCLASSES = new Set([
  SubClassName.ELDRITCH_KNIGHT,
  SubClassName.ARCANE_TRICKSTER,
]);

export function getSpellcastingCasterLevel(character: Character): number {
  const { characterClasses, subClasses } = getClassesAndSubclasses(character);

  const mainLevels = characterClasses.reduce(
    (sum, { characterClass, level }) => {
      if (FULL_CASTERS.has(characterClass.type)) {
        return sum + level;
      }
      if (HALF_CASTERS_ROUND_DOWN.has(characterClass.type)) {
        return sum + Math.floor(level / 2);
      }
      if (HALF_CASTERS_ROUND_UP.has(characterClass.type)) {
        return sum + Math.ceil(level / 2);
      }
      return sum;
    },
    0,
  );

  const subLevels = subClasses.reduce((sum, { characterClass, level }) => {
    if (THIRD_CASTER_SUBCLASSES.has(characterClass.name)) {
      return sum + Math.floor(level / 3);
    }
    return sum;
  }, 0);

  return mainLevels + subLevels;
}

export function getPactMagicWarlockLevel(character: Character): number {
  const { characterClasses } = getClassesAndSubclasses(character);
  return (
    characterClasses.find(
      ({ characterClass }) => characterClass.type === ClassName.WARLOCK,
    )?.level ?? 0
  );
}

export function getSpellcastingMaxSlots(
  casterLevel: number,
): Record<number, number> {
  if (casterLevel <= 0) {
    return {};
  }

  const result: Record<number, number> = {};
  for (const { level, values } of FULLCASTER_SPELL_SLOTS) {
    const slots = values[casterLevel - 1] ?? 0;
    if (slots > 0) {
      result[level] = slots;
    }
  }
  return result;
}

export function getPactMagicSlots(
  character: Character,
  warlockLevel: number,
): { slotLevel: number; slotCount: number } | undefined {
  if (warlockLevel <= 0) {
    return undefined;
  }

  const { referenceClass: warlockClass } = getReferenceClass(
    character,
    ClassName.WARLOCK,
  );
  const spellsSlotsColumn = warlockClass?.table?.columns?.find(
    (c) => c.key === "spellsSlots",
  );
  const slotLevelColumn = warlockClass?.table?.columns?.find(
    (c) => c.key === "slotLevel",
  );

  const slotCount =
    (spellsSlotsColumn?.values[warlockLevel - 1] as number) ?? 0;
  const slotLevel = (slotLevelColumn?.values[warlockLevel - 1] as number) ?? 0;

  if (slotCount <= 0) {
    return undefined;
  }
  return { slotLevel, slotCount };
}

export function getScalingDelta(
  base: number | undefined,
  scaled: number | undefined,
): number | undefined {
  if (base === undefined || scaled === undefined || scaled === base) {
    return undefined;
  }
  return scaled - base;
}
