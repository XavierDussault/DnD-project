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

    return { referenceSpecies, parentSpecies, speciesFeatures };
  }, [character.species]);
}
