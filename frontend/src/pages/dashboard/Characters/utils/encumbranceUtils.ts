import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { Size } from "~dtos/enums/size";
import { EncumbranceLevel } from "./enum/encumbrance-level";

export type EncumbranceState = {
  carriedWeight: number;
  coinWeight: number;
  encumberedThreshold: number;
  heavilyEncThreshold: number;
  immobileThreshold: number;
  encumbranceType: EncumbraceType;
};

const SIZE_MULTIPLIERS: Record<Size, number> = {
  [Size.TINY]: 0.5,
  [Size.SMALL]: 1,
  [Size.MEDIUM]: 1,
  [Size.LARGE]: 2,
  [Size.HUGE]: 4,
  [Size.GARGANTUAN]: 8,
};

function getSizeMultiplier(
  encumbranceType: EncumbraceType,
  size?: Size,
): number {
  return size && encumbranceType === EncumbraceType.USE
    ? SIZE_MULTIPLIERS[size]
    : 1;
}

export function getEncumbranceThresholds(
  strengthScore: number,
  encumbranceType: EncumbraceType,
  size?: Size,
  capacityMultiplier = 1,
) {
  const multiplier =
    getSizeMultiplier(encumbranceType, size) * capacityMultiplier;

  return {
    encumberedThreshold: 5 * strengthScore * multiplier,
    heavilyEncThreshold: 10 * strengthScore * multiplier,
    immobileThreshold: 15 * strengthScore * multiplier,
  };
}

export function getEncumbranceLevel(state: EncumbranceState): EncumbranceLevel {
  const {
    carriedWeight,
    encumberedThreshold,
    heavilyEncThreshold,
    immobileThreshold,
    encumbranceType,
  } = state;

  if (encumbranceType === EncumbraceType.IGNORE) {
    return EncumbranceLevel.UNENCUMBERED;
  }

  if (encumbranceType === EncumbraceType.VARIANT) {
    if (carriedWeight > heavilyEncThreshold) {
      return EncumbranceLevel.HEAVILY_ENCUMBERED;
    }
    if (carriedWeight > encumberedThreshold) {
      return EncumbranceLevel.ENCUMBERED;
    }
    return EncumbranceLevel.UNENCUMBERED;
  }

  // Règle normale : seul le dépassement de la capacité max compte
  return carriedWeight > immobileThreshold
    ? EncumbranceLevel.OVER_CARRYING_CAPACITY
    : EncumbranceLevel.UNENCUMBERED;
}

export function getEncumbranceTextKey(
  level: EncumbranceLevel,
):
  | "unencumbered"
  | "encumbered"
  | "heavilyEncumbered"
  | "overCarryingCapacity" {
  switch (level) {
    case EncumbranceLevel.ENCUMBERED:
      return "encumbered";
    case EncumbranceLevel.HEAVILY_ENCUMBERED:
      return "heavilyEncumbered";
    case EncumbranceLevel.OVER_CARRYING_CAPACITY:
      return "overCarryingCapacity";
    default:
      return "unencumbered";
  }
}
