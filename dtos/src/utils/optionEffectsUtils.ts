import { Skill, SKILLS } from "~dtos/constants/skills";
import { DEFAULT_ABILITY_MAX_SCORE } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { BaseFeature } from "~dtos/types/character-class.type";
import {
  FeatureEffects,
  OptionEffects,
} from "~dtos/types/feature-effects.type";
import { LimitedUse } from "~dtos/types/limited-use.type";
import { getAllFeatureOwners } from "./actionsUtils";
import { getChosenOptions } from "./commonUtils";

type FeatureOwnerSource = Parameters<typeof getAllFeatureOwners>[0];

export function getChosenOptionEffects(
  feature: Pick<BaseFeature, "name" | "optionEffects">,
  character: Pick<Character, "choices">,
): OptionEffects[] {
  if (!feature.optionEffects) {
    return [];
  }

  const chosenOptions = getChosenOptions(character, feature.name);
  return feature.optionEffects.filter(({ name }) => chosenOptions.has(name));
}

export function applyChosenOptionEffects<T extends BaseFeature>(
  feature: T,
  character: Pick<Character, "choices">,
): T {
  const chosenEffects = getChosenOptionEffects(feature, character);
  if (chosenEffects.length === 0) {
    return feature;
  }

  const sources: FeatureEffects[] = [feature, ...chosenEffects];

  return {
    ...feature,
    sight: sources.find(({ sight }) => sight)?.sight,
    skillAdvantage: sources.flatMap((source) => source.skillAdvantage ?? []),
    conditionAdvantage: sources.flatMap(
      (source) => source.conditionAdvantage ?? [],
    ),
    spellModifiers: sources.flatMap((source) => source.spellModifiers ?? []),
    carryingCapacityMultiplier: sources.reduce(
      (total, source) => total * (source.carryingCapacityMultiplier ?? 1),
      1,
    ),
  };
}

function getAllChosenOptionEffects(source: FeatureOwnerSource) {
  return getAllFeatureOwners(source).flatMap((owner) =>
    owner.kind === "classFeature"
      ? getChosenOptionEffects(owner.feature, source)
      : [],
  );
}

export function getChosenOptionSkills(source: FeatureOwnerSource): Skill[] {
  const skillNames = new Set(
    getAllChosenOptionEffects(source).flatMap(({ skills }) => skills ?? []),
  );
  return SKILLS.filter(({ name }) => skillNames.has(name));
}

export function getChosenOptionUses(
  source: FeatureOwnerSource,
): { trackingId: string; limitedUse: LimitedUse }[] {
  return getAllChosenOptionEffects(source).flatMap(({ name, uses }) =>
    uses ? [{ trackingId: name, limitedUse: uses }] : [],
  );
}

export function getAbilityMaxScore(
  source: FeatureOwnerSource,
  ability: Ability,
): number {
  const maxScores = getAllFeatureOwners(source).flatMap((owner) =>
    owner.kind === "classFeature"
      ? (owner.feature.abilityIncrease ?? [])
          .filter(({ abilities }) => abilities.includes(ability))
          .map(({ maxScore }) => maxScore ?? DEFAULT_ABILITY_MAX_SCORE)
      : [],
  );

  return Math.max(DEFAULT_ABILITY_MAX_SCORE, ...maxScores);
}
