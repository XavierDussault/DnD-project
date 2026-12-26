import { AbilityScore, AbilityScores } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import Equipment from "../equipment/equipment";

export const DEFAULT_ABILITY_MAX_SCORE = 20;

function getCappedAbilityScore(
  baseScore: number,
  { bonus, maxScore = DEFAULT_ABILITY_MAX_SCORE }: AbilityScore,
) {
  return Math.min(baseScore + bonus, Math.max(baseScore, maxScore));
}

export function getTotalAbilityScore(
  ability: Ability,
  equippedItems: Inventory["items"],
  abilityScores?: AbilityScores,
) {
  if (!abilityScores) {
    return 0;
  }

  const { baseScore, bonus, overrideScore, scoreModifier } =
    abilityScores[ability];

  const { setScore } = getAbilitySetScore(ability, equippedItems);
  const { stackingBonus } = getAbilityStackingBonus(ability, equippedItems);

  if (overrideScore) {
    return Math.min(overrideScore + bonus + stackingBonus, 30);
  }

  if (setScore > 0) {
    return Math.min(
      setScore + bonus + (scoreModifier ?? 0) + stackingBonus,
      30,
    );
  }

  return Math.min(
    baseScore
      ? Math.max(
          getCappedAbilityScore(baseScore, abilityScores[ability]) +
            (scoreModifier ?? 0) +
            stackingBonus,
          1,
        )
      : 0,
    30,
  );
}

export function getAbilityScoreModifier(
  ability: Ability,
  abilityScores: AbilityScores,
  equippedItems: Inventory["items"],
) {
  const totalScore = getTotalAbilityScore(
    ability,
    equippedItems,
    abilityScores,
  );

  return Math.floor((totalScore - 10) / 2);
}

export function getAbilitySetScore(
  ability: Ability,
  equippedItems: Inventory["items"],
) {
  const setItems = equippedItems
    .map((item) => getActiveEquipment(item))
    .filter((equipment): equipment is Equipment => !!equipment)
    .filter(
      (equipment) =>
        equipment?.setScore && equipment.setScore?.ability === ability,
    );

  const setScore = Math.max(
    ...setItems.map((equipment) => equipment?.setScore?.score ?? 0),
    0,
  );

  return { setItems, setScore };
}

export function getAbilityStackingBonus(
  ability: Ability,
  equippedItems: Inventory["items"],
) {
  const stackingItems = equippedItems
    .map((item) => getActiveEquipment(item))
    .filter((equipment): equipment is Equipment => !!equipment)
    .filter(
      (equipment) =>
        equipment?.stackingBonus &&
        equipment.stackingBonus?.ability === ability,
    );

  const stackingBonus = stackingItems
    .map((equipment) => equipment?.stackingBonus?.score ?? 0)
    .reduce((acc, score) => acc + score, 0);

  return { stackingItems, stackingBonus };
}
