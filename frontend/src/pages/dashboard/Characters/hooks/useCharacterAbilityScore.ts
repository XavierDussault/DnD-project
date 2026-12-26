import { useMemo } from "react";
import {
  getAbilityScoreModifier,
  getAbilitySetScore,
  getAbilityStackingBonus,
  getTotalAbilityScore,
} from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterEquippedItems from "./useCharacterEquippedItems";
import useCharacterSpecies from "./useCharacterSpecies";

function getAbilityIncreaseScore(
  feature: { abilityIncrease?: { abilities: Ability[]; score: number }[] },
  ability: Ability,
) {
  return (
    feature.abilityIncrease?.find((inc) => inc.abilities.includes(ability))
      ?.score ?? 0
  );
}

function hasAbilityIncrease(
  feature: { abilityIncrease?: { abilities: Ability[] }[] },
  ability: Ability,
) {
  return feature.abilityIncrease?.some((inc) =>
    inc.abilities.includes(ability),
  );
}

export default function useCharacterAbilityScore(
  character: Character,
  ability: Ability,
) {
  const { equippedItems } = useCharacterEquippedItems(character);
  const { parentSpecies, referenceSpecies, speciesFeatures } =
    useCharacterSpecies(character);
  const characterClasses = useCharacterClasses(character);

  return useMemo(() => {
    const totalScore = getTotalAbilityScore(
      ability,
      equippedItems,
      character.abilityScores,
    );
    const { setScore, setItems } = getAbilitySetScore(ability, equippedItems);
    const { stackingBonus, stackingItems } = getAbilityStackingBonus(
      ability,
      equippedItems,
    );
    const modifier = getAbilityScoreModifier(
      ability,
      character.abilityScores,
      equippedItems,
    );

    const speciesIncreases = speciesFeatures
      .filter((f) => hasAbilityIncrease(f, ability))
      .map((f) => {
        const isReferenceFeature = referenceSpecies?.features.some(
          (rf) => rf.name === f.name,
        );
        const source = isReferenceFeature
          ? referenceSpecies?.name
          : parentSpecies?.name;
        return source
          ? { score: getAbilityIncreaseScore(f, ability), source }
          : null;
      })
      .filter((inc) => inc !== null);

    const classIncreases = characterClasses.flatMap(
      ({ characterClass, subClass, unlockedFeatures }) =>
        unlockedFeatures
          .filter((f) => hasAbilityIncrease(f, ability))
          .map((f) => {
            const source = f.isSubclassFeature
              ? subClass?.name
              : characterClass?.type;
            return source
              ? { score: getAbilityIncreaseScore(f, ability), source }
              : null;
          })
          .filter((inc) => inc !== null),
    );

    return {
      totalScore,
      setScore,
      setItems,
      stackingBonus,
      stackingItems,
      modifier,
      speciesIncreases,
      classIncreases,
    };
  }, [
    ability,
    equippedItems,
    character.abilityScores,
    speciesFeatures,
    referenceSpecies,
    parentSpecies,
    characterClasses,
  ]);
}
