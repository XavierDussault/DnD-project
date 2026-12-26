import { useMemo } from "react";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { getTotalProficiencyBonus } from "~dtos/utils/equipmentUtils";
import { getFeatInitiativeBonus } from "~dtos/utils/featUtils";
import useCharacterClasses from "./useCharacterClasses";

export default function useInitiativeModifier(
  character: Character,
  equippedItems: Inventory["items"],
): number {
  const characterClasses = useCharacterClasses(character);

  return useMemo(() => {
    const featureNames = new Set(
      characterClasses.flatMap(({ unlockedFeatures }) =>
        unlockedFeatures.map(({ name }) => name),
      ),
    );
    const halfProficiency =
      getTotalProficiencyBonus(character, equippedItems) / 2;

    let halfProficiencyBonus = 0;
    if (featureNames.has(SubClassFeatureName.REMARKABLE_ATHLETE)) {
      halfProficiencyBonus = Math.ceil(halfProficiency);
    } else if (featureNames.has(ClassFeatureName.JACK_OF_ALL_TRADES)) {
      halfProficiencyBonus = Math.floor(halfProficiency);
    }

    return (
      getAbilityScoreModifier(
        Ability.DEXTERITY,
        character.abilityScores,
        equippedItems,
      ) +
      halfProficiencyBonus +
      getFeatInitiativeBonus(character)
    );
  }, [character, characterClasses, equippedItems]);
}
