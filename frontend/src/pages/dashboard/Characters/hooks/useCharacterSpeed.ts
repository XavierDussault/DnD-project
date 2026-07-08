import { useMemo } from "react";
import { Armor } from "~dtos/constants/equipment/equipment";
import { getTotalAbilityScore } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import { Condition } from "~dtos/enums/conditions";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { FeatName } from "~dtos/enums/feat-name";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SpeedType } from "~dtos/enums/speed-type";
import { SpeedModifier } from "~dtos/types/speed-modifier.type";
import { CharacterSpeeds, Speeds } from "~dtos/types/speeds.type";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import {
  getTotalWeight,
  mapToCharacterEquipmentItem,
} from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterConditions from "./useCharacterConditions";
import useCharacterEquippedItems from "./useCharacterEquippedItems";
import useCharacterSpecies from "./useCharacterSpecies";

// ─── Types ───────────────────────────────────────────────────────────────────

type SpeedContext = {
  hasFeat: (n: FeatName) => boolean;
};

type ArmorState = {
  wearingHeavy: Armor | undefined;
  wearingArmour: boolean;
};

type EncumbranceState = {
  carriedWeight: number;
  encumberedThreshold: number;
  heavilyEncThreshold: number;
  immobileThreshold: number;
  encumbranceType: EncumbraceType;
};

// ─── Speed helpers ────────────────────────────────────────────────────────────

export const ZERO_SPEEDS: Speeds = {
  [SpeedType.WALKING]: 0,
  [SpeedType.CLIMBING]: 0,
  [SpeedType.SWIMMING]: 0,
  [SpeedType.FLYING]: 0,
  [SpeedType.BURROWING]: 0,
};

function addSpeeds(a: Speeds, b: Partial<Speeds>): Speeds {
  return {
    [SpeedType.WALKING]: a[SpeedType.WALKING] + (b[SpeedType.WALKING] ?? 0),
    [SpeedType.CLIMBING]: a[SpeedType.CLIMBING] + (b[SpeedType.CLIMBING] ?? 0),
    [SpeedType.SWIMMING]: a[SpeedType.SWIMMING] + (b[SpeedType.SWIMMING] ?? 0),
    [SpeedType.FLYING]: a[SpeedType.FLYING] + (b[SpeedType.FLYING] ?? 0),
    [SpeedType.BURROWING]:
      a[SpeedType.BURROWING] + (b[SpeedType.BURROWING] ?? 0),
  };
}

function clampSpeeds(speeds: Speeds, min = 0): Speeds {
  return Object.fromEntries(
    Object.entries(speeds).map(([key, value]) => [key, Math.max(min, value)]),
  ) as Speeds;
}

function setSpeedAtLeast(
  speeds: Speeds,
  type: SpeedType,
  value: number,
): Speeds {
  return { ...speeds, [type]: Math.max(speeds[type], value) };
}

function mirrorWalkingSpeed(speeds: Speeds, type: SpeedType): Speeds {
  return setSpeedAtLeast(speeds, type, speeds[SpeedType.WALKING]);
}

function halveAllSpeeds(speeds: Speeds): Speeds {
  return Object.fromEntries(
    Object.entries(speeds).map(([key, value]) => [key, Math.floor(value / 2)]),
  ) as Speeds;
}

// ─── SpeedModifier phase functions ────────────────────────────────────────────

function applyGrantedSpeeds(
  speeds: Speeds,
  modifiers: SpeedModifier[],
): Speeds {
  for (const mod of modifiers) {
    if (mod.grantsSpeedType != null) {
      speeds = setSpeedAtLeast(
        speeds,
        mod.grantsSpeedType.type,
        mod.grantsSpeedType.speed,
      );
    }
  }
  return speeds;
}

function applySpeedBoosts(speeds: Speeds, modifiers: SpeedModifier[]): Speeds {
  for (const mod of modifiers) {
    if (mod.speedBoost != null) {
      if (mod.speedBoostType == null) {
        speeds = addSpeeds(speeds, {
          [SpeedType.WALKING]: mod.speedBoost,
          [SpeedType.CLIMBING]: mod.speedBoost,
          [SpeedType.SWIMMING]: mod.speedBoost,
          [SpeedType.FLYING]: mod.speedBoost,
          [SpeedType.BURROWING]: mod.speedBoost,
        });
      } else {
        speeds = {
          ...speeds,
          [mod.speedBoostType]: speeds[mod.speedBoostType] + mod.speedBoost,
        };
      }
    }
  }
  return speeds;
}

function applyMirrorSpeeds(speeds: Speeds, modifiers: SpeedModifier[]): Speeds {
  for (const mod of modifiers) {
    if (mod.mirrorWalkSpeed != null) {
      speeds = mirrorWalkingSpeed(speeds, mod.mirrorWalkSpeed);
    }
  }
  return speeds;
}

function applyMinSpeeds(speeds: Speeds, modifiers: SpeedModifier[]): Speeds {
  for (const mod of modifiers) {
    if (mod.minWalkSpeed != null) {
      speeds = setSpeedAtLeast(speeds, SpeedType.WALKING, mod.minWalkSpeed);
    }
  }
  return speeds;
}

// ─── Autres phase functions ───────────────────────────────────────────────────

function getBaseSpeed(
  speciesFeatures: ReturnType<typeof useCharacterSpecies>["speciesFeatures"],
  parentSpecies: ReturnType<typeof useCharacterSpecies>["parentSpecies"],
): Speeds {
  const fleetOfFoot = speciesFeatures.find(
    (f) => f.name === SpeciesFeatureName.FLEET_OF_FOOT,
  );
  return {
    ...ZERO_SPEEDS,
    ...(fleetOfFoot?.speed ?? parentSpecies?.speed),
  };
}

function applyArmorAndEncumbrancePenalties(
  speeds: Speeds,
  ctx: SpeedContext,
  armor: ArmorState,
  encumbrance: EncumbranceState,
  monkSpeedBonus: number,
  strengthScore: number,
): Speeds {
  if (ctx.hasFeat(FeatName.MOBILE)) {
    speeds = addSpeeds(speeds, {
      [SpeedType.WALKING]: 10,
      [SpeedType.CLIMBING]: 10,
      [SpeedType.SWIMMING]: 10,
      [SpeedType.FLYING]: 10,
      [SpeedType.BURROWING]: 10,
    });
  }

  if (armor.wearingArmour === false) {
    speeds = {
      ...speeds,
      [SpeedType.WALKING]: speeds[SpeedType.WALKING] + monkSpeedBonus,
    };
  }

  const armorStrengthRequirement =
    (armor.wearingHeavy as Armor)?.armorCategory.strengthRequirement ?? 0;
  if (armorStrengthRequirement > strengthScore) {
    speeds = addSpeeds(speeds, {
      [SpeedType.WALKING]: -10,
      [SpeedType.CLIMBING]: -10,
      [SpeedType.SWIMMING]: -10,
      [SpeedType.BURROWING]: -10,
    });
  }

  if (
    encumbrance.encumbranceType !== EncumbraceType.IGNORE &&
    encumbrance.carriedWeight > encumbrance.immobileThreshold
  ) {
    return { ...speeds, [SpeedType.WALKING]: 5 };
  }

  if (
    encumbrance.encumbranceType === EncumbraceType.VARIANT &&
    encumbrance.carriedWeight > encumbrance.encumberedThreshold
  ) {
    const penalty =
      encumbrance.carriedWeight > encumbrance.heavilyEncThreshold ? -20 : -10;
    speeds = addSpeeds(speeds, {
      [SpeedType.WALKING]: penalty,
      [SpeedType.CLIMBING]: penalty,
      [SpeedType.SWIMMING]: penalty,
      [SpeedType.FLYING]: penalty,
      [SpeedType.BURROWING]: penalty,
    });
  }

  return speeds;
}

function applyConditionsAndExhaustion(
  speeds: Speeds,
  activeConditions: Condition[],
  exhaustionLevel: number,
  encumbrance: EncumbranceState,
): Speeds | null {
  const immobilisingConditions = new Set([
    Condition.GRAPPLED,
    Condition.RESTRAINED,
    Condition.PARALYZED,
    Condition.PETRIFIED,
    Condition.UNCONSCIOUS,
  ]);

  if (
    activeConditions.some((c) => immobilisingConditions.has(c)) ||
    encumbrance.carriedWeight > encumbrance.immobileThreshold ||
    exhaustionLevel >= 5
  ) {
    return null;
  }

  if (exhaustionLevel >= 2) {
    speeds = halveAllSpeeds(speeds);
  }

  return speeds;
}

// ─── Monk bonus extraction ────────────────────────────────────────────────────

function getMonkSpeedBonus(
  classes: ReturnType<typeof useCharacterClasses>,
): number {
  const monkClass = classes.find(
    (c) => c.characterClass?.type === ClassName.MONK,
  );
  if (!monkClass) {
    return 0;
  }

  const movementColumn = monkClass.characterClass?.table?.columns?.find(
    (col) => col.key === "movement",
  );
  const valueAtLevel =
    movementColumn?.values[(monkClass.classLevel.level ?? 1) - 1]?.toString() ??
    "+0";

  return Number.parseInt(valueAtLevel.replace("+", ""), 10);
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export default function useCharacterSpeed(
  character: Character,
  characterSheet: CharacterSheet,
): CharacterSpeeds {
  const { activeConditions, exhaustionLevel } =
    useCharacterConditions(characterSheet);

  const classes = useCharacterClasses(character);

  const { parentSpecies, speciesFeatures } = useCharacterSpecies(character);

  const { inventory, equippedItems } = useCharacterEquippedItems(character);

  const referenceEquippedItems = useMemo(
    () =>
      equippedItems
        .map((item) => getReferenceEquipment(item))
        .filter((equipment) => equipment !== null),
    [equippedItems],
  );

  const classFeatures = useMemo(
    () => classes.flatMap((c) => c.unlockedFeatures),
    [classes],
  );

  const strengthScore = getTotalAbilityScore(
    Ability.STRENGTH,
    equippedItems,
    character.abilityScores,
  );

  return useMemo(() => {
    // ── Context ──────────────────────────────────────────────────────────────

    const ctx: SpeedContext = {
      hasFeat: (n) =>
        [character.choices.classSelection, character.choices.species]
          .flat()
          .some((c) => c.value.includes(n)),
    };

    // ── SpeedModifiers agrégés ────────────────────────────────────────────────
    // Buffs des équipements + features de classe — source unique pour les 4 phases génériques

    const itemModifiers: SpeedModifier[] = referenceEquippedItems.filter(
      (eq): eq is typeof eq & Required<SpeedModifier> =>
        eq.speedBoost != null ||
        eq.grantsSpeedType != null ||
        eq.mirrorWalkSpeed != null ||
        eq.minWalkSpeed != null,
    );

    const featureModifiers: SpeedModifier[] = classFeatures.filter(
      (f): f is typeof f & SpeedModifier =>
        f.speedBoost != null ||
        f.grantsSpeedType != null ||
        f.mirrorWalkSpeed != null ||
        f.minWalkSpeed != null,
    );

    const modifiers: SpeedModifier[] = [...itemModifiers, ...featureModifiers];

    // ── Armor state ───────────────────────────────────────────────────────────

    const equippedArmor = referenceEquippedItems.filter(
      (eq) => eq?.equipmentType === EquipmentType.ARMOR,
    );
    const armor: ArmorState = {
      wearingHeavy: equippedArmor.find(
        (eq) => (eq as Armor).armorCategory.armorType === ArmorType.HEAVY,
      ) as Armor,
      wearingArmour:
        equippedArmor.some(
          (eq) => (eq as Armor).armorCategory.armorType === ArmorType.MEDIUM,
        ) || equippedArmor.length > 0,
    };

    // ── Encumbrance state ─────────────────────────────────────────────────────

    const encumbrance: EncumbranceState = {
      carriedWeight: getTotalWeight(
        mapToCharacterEquipmentItem(inventory?.items ?? []),
      ),
      encumberedThreshold: 5 * strengthScore,
      heavilyEncThreshold: 10 * strengthScore,
      immobileThreshold: 15 * strengthScore,
      encumbranceType: character.preferences.encumbranceType,
    };

    // ── Phase 1 — Base speed ──────────────────────────────────────────────────
    let speeds = getBaseSpeed(speciesFeatures, parentSpecies);

    // ── Phase 2 — Vitesses fixes accordées (grantsSpeedType) ─────────────────
    speeds = applyGrantedSpeeds(speeds, modifiers);

    // ── Phase 3 — Modificateurs additifs (speedBoost) + armure + encombrement
    const monkSpeedBonus = getMonkSpeedBonus(classes);
    speeds = applySpeedBoosts(speeds, modifiers);
    speeds = applyArmorAndEncumbrancePenalties(
      speeds,
      ctx,
      armor,
      encumbrance,
      monkSpeedBonus,
      strengthScore,
    );
    speeds = clampSpeeds(speeds);

    // ── Phase 4 — Miroirs (mirrorWalkSpeed) ───────────────────────────────────
    speeds = applyMirrorSpeeds(speeds, modifiers);

    const baseBeforeConditions = { ...speeds };

    // ── Phase 5 — Conditions & exhaustion ────────────────────────────────────
    const afterConditions = applyConditionsAndExhaustion(
      speeds,
      activeConditions,
      exhaustionLevel,
      encumbrance,
    );
    if (afterConditions === null) {
      return { effective: ZERO_SPEEDS, base: baseBeforeConditions };
    }
    speeds = afterConditions;

    // ── Phase 6 — Minimums garantis (minWalkSpeed) ───────────────────────────
    speeds = applyMinSpeeds(speeds, modifiers);

    const finalSpeeds = clampSpeeds(speeds);

    return { effective: finalSpeeds, base: baseBeforeConditions };
  }, [
    referenceEquippedItems,
    classFeatures,
    inventory?.items,
    strengthScore,
    character.preferences.encumbranceType,
    character.choices.classSelection,
    character.choices.species,
    speciesFeatures,
    parentSpecies,
    classes,
    activeConditions,
    exhaustionLevel,
  ]);
}
