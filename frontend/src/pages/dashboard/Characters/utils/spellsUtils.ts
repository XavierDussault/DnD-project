// spellScaling.ts

import Equipment from "~dtos/constants/equipment/equipment";
import { Character, SpellSlotUsage } from "~dtos/dto/character-dto";
import { Damage } from "~dtos/dto/damage";
import { Inventory } from "~dtos/dto/inventory";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import Spell, { SpellScaling } from "~dtos/types/spell.type";
import {
  getTotalEquipmentBonus,
  getTotalProficiencyBonus,
} from "~dtos/utils/equipmentUtils";
import { getPactMagicSlots } from "~dtos/utils/spellcastingUtils";
import { SpellAttackSource } from "../partials/actions/attackTable/SpellAttack";
import { resolveAttackValue } from "./attackFormatUtils";

export interface SpellAvailability {
  applicable: boolean;
  canCast: boolean;
  remainingCharges?: number;
  maxCharges?: number;
}

export interface SpellSlotAvailability {
  spellcasting: SpellAvailability;
  pactMagic: SpellAvailability;
}

function isDiceValue(
  value: Damage["value"],
): value is { amount: number; dieValue: number } {
  return typeof value === "object";
}

function getScalingIncrements(
  scaling: SpellScaling,
  characterLevel: number,
  spellLevel: number,
): number {
  const current = scaling.by === "characterLevel" ? characterLevel : spellLevel;

  if (current < scaling.startAt) {
    return 0;
  }

  return Math.floor((current - scaling.startAt) / scaling.every) + 1;
}

function scaleDamageValue(
  base: Damage["value"],
  increaseBy: Damage["value"],
  increments: number,
  max?: Damage["value"],
): Damage["value"] {
  if (increments <= 0) {
    return base;
  }

  let scaled: Damage["value"];

  if (isDiceValue(base) && isDiceValue(increaseBy)) {
    scaled = {
      amount: base.amount + increaseBy.amount * increments,
      dieValue: base.dieValue,
    };
  } else if (!isDiceValue(base) && !isDiceValue(increaseBy)) {
    scaled = base + increaseBy * increments;
  } else {
    return base;
  }

  if (max !== undefined) {
    if (isDiceValue(scaled) && isDiceValue(max)) {
      scaled = { ...scaled, amount: Math.min(scaled.amount, max.amount) };
    } else if (!isDiceValue(scaled) && !isDiceValue(max)) {
      scaled = Math.min(scaled, max);
    }
  }

  return scaled;
}

function scaleNumericValue(
  base: number,
  increaseBy: Damage["value"],
  increments: number,
  max?: Damage["value"],
): number {
  if (increments <= 0) {
    return base;
  }

  if (isDiceValue(increaseBy)) {
    return base;
  }

  let scaled = base + increaseBy * increments;

  if (max !== undefined && !isDiceValue(max)) {
    scaled = Math.min(scaled, max);
  }

  return scaled;
}

/**
 * Scaling pour damage/extraDamage (kind référence un Damage complet).
 */
export function getScaledDamage(
  baseDamage: Damage,
  scalingRules: SpellScaling[] | undefined,
  characterLevel: number,
  spellLevel: number,
  kind: "damage" | "extraDamage" = "damage",
): Damage {
  const rule = scalingRules?.find((s) => s.kind === kind);

  if (!rule) {
    return baseDamage;
  }

  const increments = getScalingIncrements(rule, characterLevel, spellLevel);

  return {
    ...baseDamage,
    value: scaleDamageValue(
      baseDamage.value,
      rule.increaseBy,
      increments,
      rule.max,
    ),
  };
}

/**
 * Scaling pour toute valeur numérique simple : damageBonus, rays, targets, area.
 */
export function getScaledNumeric(
  baseValue: number,
  scalingRules: SpellScaling[] | undefined,
  characterLevel: number,
  spellLevel: number,
  kind: "damageBonus" | "rays" | "targets" | "area",
): number {
  const rule = scalingRules?.find((s) => s.kind === kind);

  if (!rule) {
    return baseValue;
  }

  const increments = getScalingIncrements(rule, characterLevel, spellLevel);

  return scaleNumericValue(baseValue, rule.increaseBy, increments, rule.max);
}

export function getScaledNumericWithDiff(
  baseValue: number,
  scalingRules: SpellScaling[] | undefined,
  characterLevel: number,
  spellLevel: number,
  kind: "damageBonus" | "rays" | "targets" | "area",
): { value: number; diff: number; isScaled: boolean } {
  const value = getScaledNumeric(
    baseValue,
    scalingRules,
    characterLevel,
    spellLevel,
    kind,
  );
  const diff = value - baseValue;

  return { value, diff, isScaled: diff > 0 };
}

export function hasScalingRule(
  scalingRules: SpellScaling[] | undefined,
  kind: SpellScaling["kind"],
): boolean {
  return scalingRules?.some((s) => s.kind === kind) ?? false;
}

export function getExtendsDuration(
  scalingRules: SpellScaling[] | undefined,
  characterLevel: number,
  spellLevel: number,
): boolean {
  const rule = scalingRules?.find(
    (s) => s.kind === "duration" && s.extendsDuration,
  );

  if (!rule) {
    return false;
  }

  const increments = getScalingIncrements(rule, characterLevel, spellLevel);
  return increments > 0;
}

function getUsedSlots(
  spellSlotUsages: SpellSlotUsage[],
  spellLevel: number,
  poolType: SpellSlotPoolType,
): number {
  return spellSlotUsages
    .filter(
      (usage) => usage.poolType === poolType && usage.spellLevel === spellLevel,
    )
    .reduce((sum, usage) => sum + usage.slotsUsed, 0);
}

function getPoolAvailability(
  max: number,
  spellSlotUsages: SpellSlotUsage[],
  spellLevel: number,
  poolType: SpellSlotPoolType,
): SpellAvailability {
  if (max === 0) {
    return { applicable: false, canCast: false };
  }

  const used = getUsedSlots(spellSlotUsages, spellLevel, poolType);

  return {
    applicable: true,
    canCast: used < max,
    remainingCharges: max - used,
    maxCharges: max,
  };
}

export function getSpellSlotAvailability(
  character: Character,
  spellSlots: Record<number, number>,
  pactSlots: ReturnType<typeof getPactMagicSlots>,
  spellLevel: number,
): SpellSlotAvailability {
  const spellcasting = getPoolAvailability(
    spellSlots[spellLevel] ?? 0,
    character.spellSlotUsages,
    spellLevel,
    SpellSlotPoolType.SPELLCASTING,
  );

  const pactMax = pactSlots?.slotLevel === spellLevel ? pactSlots.slotCount : 0;
  const pactMagic = getPoolAvailability(
    pactMax,
    character.spellSlotUsages,
    spellLevel,
    SpellSlotPoolType.PACT_MAGIC,
  );

  return { spellcasting, pactMagic };
}

export function getEquipmentSpellAvailability(
  equipmentSpellConfig: SpellAttackSource["equipmentSpellConfig"],
  character: Character,
  equippedItems: Inventory["items"],
  sourceEquipment?: Equipment,
): SpellAvailability {
  const item = equippedItems.find((i) => i.id === equipmentSpellConfig?.itemId);
  const maxCharges = resolveAttackValue(
    sourceEquipment?.uses?.amount,
    character,
    equippedItems,
  );

  if (!item || maxCharges === undefined) {
    return { applicable: false, canCast: false };
  }

  const used = item.chargeUsed ?? 0;
  const remaining = maxCharges - used;

  return {
    applicable: true,
    canCast: remaining >= (equipmentSpellConfig?.cost ?? 0),
    remainingCharges: remaining,
    maxCharges,
  };
}

export function getNextPoolUsage(pool: SpellAvailability): number {
  const used = (pool.maxCharges ?? 0) - (pool.remainingCharges ?? 0);
  return used + 1;
}

export function addDamageModifier(
  damageBonus: number | undefined,
  damageModifier: number | undefined,
): number | undefined {
  return damageModifier === undefined
    ? damageBonus
    : (damageBonus ?? 0) + damageModifier;
}

export function resolveSpellDamageBonus(
  { spell, damageModifier }: SpellAttackSource,
  spellCastingModifier: number,
  scaledDamageBonus?: number,
): Spell["damageBonus"] {
  const baseBonus = spell.addModifier
    ? spellCastingModifier
    : spell.damageBonus;
  return addDamageModifier(scaledDamageBonus ?? baseBonus, damageModifier);
}

export function getSpellSourceKey({
  spell,
  className,
  sourceEquipment,
  featureSpellConfig,
}: SpellAttackSource): string {
  return [
    spell.name,
    className ?? sourceEquipment?.name,
    featureSpellConfig?.optionName,
  ]
    .filter(Boolean)
    .join("-");
}

export function isSpellCastAtWill({
  spell,
  equipmentSpellConfig,
  featureSpellConfig,
}: SpellAttackSource): boolean {
  return (
    spell.level === 0 ||
    equipmentSpellConfig?.cost === 0 ||
    featureSpellConfig?.kind === "atWill"
  );
}

export function getDisplayedCharges(
  { equipmentSpellConfig, featureSpellConfig }: SpellAttackSource,
  spellAvailability: SpellAvailability,
): { remainingCharges?: number; maxCharges?: number } {
  if (!equipmentSpellConfig && featureSpellConfig?.kind !== "pactSlot") {
    return {};
  }
  return {
    remainingCharges: spellAvailability.remainingCharges,
    maxCharges: spellAvailability.maxCharges,
  };
}

export function getConfiguredSpellLevelRange(
  spell: Spell,
  { targetLevel, maxLevel }: { targetLevel?: number; maxLevel?: number },
): { min: number; max: number } {
  if (targetLevel !== undefined) {
    return { min: targetLevel, max: targetLevel };
  }

  if (maxLevel !== undefined) {
    return { min: spell.level, max: maxLevel };
  }

  return { min: spell.level, max: spell.level };
}

export function getConfiguredSpellLevels({
  spell,
  equipmentSpellConfig,
  featureSpellConfig,
}: SpellAttackSource): number[] {
  const levelConfig = equipmentSpellConfig ?? featureSpellConfig;
  if (!levelConfig) {
    return [];
  }

  const { min, max } = getConfiguredSpellLevelRange(spell, levelConfig);
  return Array.from({ length: max - min + 1 }, (_, index) => min + index);
}

export function isSpellVisibleAtLevel(
  source: SpellAttackSource,
  sectionLevel: number,
  slotLevels: Set<number>,
): boolean {
  const { spell, equipmentSpellConfig, featureSpellConfig } = source;

  if (equipmentSpellConfig ?? featureSpellConfig) {
    return getConfiguredSpellLevels(source).includes(sectionLevel);
  }

  const castableLevels =
    spell.level === 0
      ? []
      : [...slotLevels].filter((level) => level >= spell.level);

  return castableLevels.length > 0
    ? castableLevels.includes(sectionLevel)
    : sectionLevel === spell.level;
}

export function getAvailableSpellLevelRange(
  spellSource: SpellAttackSource,
  maxSpellLevel: number,
): { min: number; max: number } {
  const { spell, equipmentSpellConfig, featureSpellConfig } = spellSource;
  const levelConfig = equipmentSpellConfig ?? featureSpellConfig;

  if (spell.level === 0) {
    return { min: 0, max: 0 };
  }

  if (levelConfig) {
    return getConfiguredSpellLevelRange(spell, levelConfig);
  }

  return { min: spell.level, max: maxSpellLevel };
}

export function getSpellAttackBonus(
  character: Character,
  equippedItems: Inventory["items"],
  spellCastingModifier: number,
): number {
  return (
    getTotalProficiencyBonus(character, equippedItems) +
    spellCastingModifier +
    getTotalEquipmentBonus(equippedItems, "spellAttackBonus")
  );
}

export function getSpellSaveDc(
  character: Character,
  equippedItems: Inventory["items"],
  spellCastingModifier: number,
): number {
  return (
    8 +
    getTotalProficiencyBonus(character, equippedItems) +
    spellCastingModifier +
    getTotalEquipmentBonus(equippedItems, "spellSaveDCBonus")
  );
}
