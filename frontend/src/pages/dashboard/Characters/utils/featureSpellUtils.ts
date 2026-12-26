import { RITUAL_SPELLS_OPTION_TYPE } from "~dtos/constants/spells/spell.options";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { ClassName } from "~dtos/enums/class-name";
import { EldritchInvocationName } from "~dtos/enums/eldritch-invocation/eldritch-invocation-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { Feature } from "~dtos/types/character-class.type";
import {
  OptionEffects,
  SpellGrant,
  SpellModifier,
} from "~dtos/types/feature-effects.type";
import { LimitedUse } from "~dtos/types/limited-use.type";
import Spell, { SpellDuration } from "~dtos/types/spell.type";
import { getLimitedUseByTrackingId } from "~dtos/utils/actionsUtils";
import { getChosenOptionEffects } from "~dtos/utils/optionEffectsUtils";
import { findReferenceSpell } from "~dtos/utils/spellsUtils";
import { SpellAttackSource } from "../partials/actions/attackTable/SpellAttack";
import { SpellAvailability } from "./spellsUtils";

export interface FeatureSpellConfig {
  kind: "atWill" | "pactSlot" | "resource" | "ritual";
  optionName: string;
  cost: number;
  trackingId?: string;
  limitedUse?: LimitedUse;
  targetLevel?: number;
  maxLevel?: number;
}

const RITUAL_MIN_MINUTES = 10;

const MINUTES_BY_TIME_UNIT: Partial<Record<TimeUnit, number>> = {
  [TimeUnit.MINUTE]: 1,
  [TimeUnit.HOUR]: 60,
};

function getRitualCastingTime(castingTime: SpellDuration): SpellDuration {
  const { value, unit } = castingTime;
  const minutes = value * ((unit && MINUTES_BY_TIME_UNIT[unit]) ?? 0);

  return minutes > RITUAL_MIN_MINUTES
    ? castingTime
    : { value: RITUAL_MIN_MINUTES, unit: TimeUnit.MINUTE };
}

function getResourceLevelLimit(spell: Spell, cost: number, maxCost?: number) {
  const isEnhancedByLevel = spell.scaling?.some(({ by }) => by === "spellSlot");
  const extraLevels = isEnhancedByLevel ? (maxCost ?? cost) - cost : 0;

  return extraLevels > 0
    ? { maxLevel: spell.level + extraLevels }
    : { targetLevel: spell.level };
}

function getFeatureSpellConfig(
  character: Character,
  spell: Spell,
  { casting }: SpellGrant,
  { name, uses }: OptionEffects,
  pactSlotLevel?: number,
): FeatureSpellConfig {
  switch (casting.kind) {
    case "atWill":
      return {
        kind: "atWill",
        optionName: name,
        cost: 0,
        targetLevel: spell.level,
      };
    case "pactSlot":
      return {
        kind: "pactSlot",
        optionName: name,
        cost: 1,
        trackingId: name,
        limitedUse: uses,
        targetLevel: pactSlotLevel ?? spell.level,
      };
    case "resource":
      return {
        kind: "resource",
        optionName: name,
        cost: casting.cost,
        trackingId: casting.resourceId,
        limitedUse: getLimitedUseByTrackingId(character, casting.resourceId),
        ...getResourceLevelLimit(
          spell,
          casting.cost,
          casting.getMaxCost?.(character),
        ),
      };
  }
}

export function getFeatureSpellSources(
  character: Character,
  className: ClassName,
  features: Feature[],
  pactSlotLevel?: number,
): SpellAttackSource[] {
  return features
    .flatMap((feature) => getChosenOptionEffects(feature, character))
    .flatMap((option) =>
      (option.spellGrants ?? []).flatMap((grant) => {
        const spell = findReferenceSpell(grant.spellName);
        return spell
          ? [
              {
                spell,
                className,
                featureSpellConfig: getFeatureSpellConfig(
                  character,
                  spell,
                  grant,
                  option,
                  pactSlotLevel,
                ),
              },
            ]
          : [];
      }),
    );
}

export function getRitualBookSpellSources(
  character: Character,
): SpellAttackSource[] {
  return character.choices.classSelection
    .filter(({ id }) => id.startsWith(`${RITUAL_SPELLS_OPTION_TYPE}.`))
    .map(({ value }) => findReferenceSpell(value as SpellName))
    .filter((spell) => spell !== undefined)
    .map((spell) => ({
      spell: { ...spell, castingTime: getRitualCastingTime(spell.castingTime) },
      className: ClassName.WARLOCK,
      featureSpellConfig: {
        kind: "ritual",
        optionName: EldritchInvocationName.BOOK_OF_ANCIENT_SECRETS,
        cost: 0,
        targetLevel: spell.level,
      },
    }));
}

function isSpellModifierApplicable(
  { spellName, className, spellLevel }: SpellModifier,
  source: SpellAttackSource,
) {
  return (
    (spellName === undefined || spellName === source.spell.name) &&
    (className === undefined || className === source.className) &&
    (spellLevel === undefined || spellLevel === source.spell.level)
  );
}

export function applySpellModifiers(
  source: SpellAttackSource,
  modifiers: SpellModifier[],
  character: Character,
  equippedItems: Inventory["items"],
): SpellAttackSource {
  const applicableModifiers = modifiers.filter((modifier) =>
    isSpellModifierApplicable(modifier, source),
  );

  if (applicableModifiers.length === 0) {
    return source;
  }

  const damageModifier = applicableModifiers.reduce(
    (total, { damageAbility }) =>
      damageAbility
        ? total +
          getAbilityScoreModifier(
            damageAbility,
            character.abilityScores,
            equippedItems,
          )
        : total,
    0,
  );
  const range =
    applicableModifiers.find((modifier) => modifier.range !== undefined)
      ?.range ?? source.spell.range;

  return { ...source, spell: { ...source.spell, range }, damageModifier };
}

export function getFeatureSpellCost(
  { kind, cost }: FeatureSpellConfig,
  spell: Spell,
  spellLevel: number,
): number {
  return kind === "resource" ? cost + spellLevel - spell.level : cost;
}

export function getFeatureSpellAvailability(
  { spell, featureSpellConfig }: SpellAttackSource,
  character: Character,
  equippedItems: Inventory["items"],
  spellLevel: number,
  pactMagic: SpellAvailability,
): SpellAvailability {
  if (!featureSpellConfig?.trackingId) {
    return { applicable: false, canCast: false };
  }

  const { kind, trackingId, limitedUse } = featureSpellConfig;
  const amount = limitedUse?.amount ?? 0;
  const maxCharges =
    typeof amount === "function" ? amount(character, equippedItems) : amount;
  const used =
    character.actionUsages.find((usage) => usage.trackingId === trackingId)
      ?.chargeUsed ?? 0;
  const remainingCharges = Math.max(maxCharges - used, 0);
  const cost = getFeatureSpellCost(featureSpellConfig, spell, spellLevel);
  const hasRequiredSlot = kind !== "pactSlot" || pactMagic.canCast;

  return {
    applicable: true,
    canCast: remainingCharges >= cost && hasRequiredSlot,
    remainingCharges,
    maxCharges,
  };
}
