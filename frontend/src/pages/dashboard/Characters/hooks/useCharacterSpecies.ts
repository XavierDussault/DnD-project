import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from "~dtos/utils/speciesUtils";

export default function useCharacterSpecies(character: Character) {
  return useMemo(() => {
    const { referenceSpecies, parentSpecies } = character.species
      ? findGlobalSpecies(character.species)
      : { referenceSpecies: null, parentSpecies: null };

    const speciesFeatures = mergeSpeciesFeatures(
      parentSpecies,
      referenceSpecies?.name,
    );

    const magicalSleepImmunityFeature = speciesFeatures.find(
      (feature) => feature.magicalSleepImmunity,
    );

    const diseaseImmunityFeature = speciesFeatures.find(
      (feature) => feature.diseaseImmunity,
    );

    return {
      referenceSpecies,
      parentSpecies,
      speciesFeatures,
      magicalSleepImmunityFeature,
      diseaseImmunityFeature,
    };
  }, [character.species]);
}
