import { FULLCASTER_SPELL_SLOTS } from "~dtos/constants/classes/spellSlots";
import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { getClassesAndSubclasses, getReferenceClass } from "./classNameUtils";

interface CasterProgression {
  levelDivisor: number;
  firstCastingLevel: number;
  roundsUpInMulticlass?: boolean;
}

const FULL_CASTER: CasterProgression = {
  levelDivisor: 1,
  firstCastingLevel: 1,
};
const HALF_CASTER: CasterProgression = {
  levelDivisor: 2,
  firstCastingLevel: 2,
};
const THIRD_CASTER: CasterProgression = {
  levelDivisor: 3,
  firstCastingLevel: 3,
};

const CLASS_PROGRESSIONS: Partial<Record<ClassName, CasterProgression>> = {
  [ClassName.ARTIFICER]: {
    levelDivisor: 2,
    firstCastingLevel: 1,
    roundsUpInMulticlass: true,
  },
  [ClassName.BARD]: FULL_CASTER,
  [ClassName.CLERIC]: FULL_CASTER,
  [ClassName.DRUID]: FULL_CASTER,
  [ClassName.PALADIN]: HALF_CASTER,
  [ClassName.RANGER]: HALF_CASTER,
  [ClassName.SORCERER]: FULL_CASTER,
  [ClassName.WIZARD]: FULL_CASTER,
};

const SUBCLASS_PROGRESSIONS: Partial<Record<SubClassName, CasterProgression>> =
  {
    [SubClassName.ARCANE_TRICKSTER]: THIRD_CASTER,
    [SubClassName.ELDRITCH_KNIGHT]: THIRD_CASTER,
  };

function getCastingSources(character: Character) {
  const { characterClasses, subClasses } = getClassesAndSubclasses(character);

  return [
    ...characterClasses.map(({ characterClass, level }) => ({
      level,
      progression: CLASS_PROGRESSIONS[characterClass.type],
    })),
    ...subClasses.map(({ characterClass, level }) => ({
      level,
      progression: SUBCLASS_PROGRESSIONS[characterClass.name],
    })),
  ].filter(
    (source): source is { level: number; progression: CasterProgression } =>
      source.progression !== undefined &&
      source.level >= source.progression.firstCastingLevel,
  );
}

export function getSpellcastingCasterLevel(character: Character): number {
  const sources = getCastingSources(character);
  const isSingleCaster = sources.length === 1;

  return sources.reduce((total, { level, progression }) => {
    const casterLevel = level / progression.levelDivisor;
    return (
      total +
      (isSingleCaster || progression.roundsUpInMulticlass
        ? Math.ceil(casterLevel)
        : Math.floor(casterLevel))
    );
  }, 0);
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
