import { useMemo } from "react";
import { getTotalAbilityScore } from "~dtos/constants/utils/abilities-utils";

import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import {
  getCoinWeight,
  getTotalWeight,
  mapToCharacterEquipmentItem,
} from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";
import {
  EncumbranceState,
  getEncumbranceLevel,
  getEncumbranceThresholds,
} from "../utils/encumbranceUtils";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterEquippedItems from "./useCharacterEquippedItems";

export default function useCharacterEncumbrance(character: Character) {
  const { inventory, equippedItems } = useCharacterEquippedItems(character);

  const characterClasses = useCharacterClasses(character);
  const capacityMultiplier = characterClasses
    .flatMap(({ unlockedFeatures }) => unlockedFeatures)
    .reduce(
      (total, feature) => total * (feature.carryingCapacityMultiplier ?? 1),
      1,
    );

  const strengthScore = getTotalAbilityScore(
    Ability.STRENGTH,
    equippedItems,
    character.abilityScores,
  );

  return useMemo(() => {
    const carriedWeight = getTotalWeight(
      mapToCharacterEquipmentItem(inventory?.items ?? []),
      character.preferences.coinWeight,
      inventory?.currency ?? { CP: 0, SP: 0, EP: 0, GP: 0, PP: 0 },
    );

    const coinWeight = getCoinWeight(
      inventory?.currency ?? { CP: 0, SP: 0, EP: 0, GP: 0, PP: 0 },
      character.preferences.coinWeight,
    );

    const state: EncumbranceState = {
      carriedWeight,
      coinWeight,
      ...getEncumbranceThresholds(
        strengthScore,
        character.preferences.encumbranceType,
        character.size,
        capacityMultiplier,
      ),
      encumbranceType: character.preferences.encumbranceType,
    };

    return { ...state, level: getEncumbranceLevel(state) };
  }, [
    inventory?.items,
    inventory?.currency,
    character.preferences.coinWeight,
    character.preferences.encumbranceType,
    character.size,
    strengthScore,
    capacityMultiplier,
  ]);
}
