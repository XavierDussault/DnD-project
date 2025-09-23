import { createContext, useContext } from "react";
import { Specie, SpecieCore } from "~dtos/constants/species/species";
import { Character } from "~dtos/dto/character-dto";

export interface CharacterSpeciesContextProps {
  readonly character?: Character;
  readonly referenceSpecies?: SpecieCore | null;
  readonly parentSpecies?: Specie | null;
}

export const CharacterSpecieContext =
  createContext<CharacterSpeciesContextProps | null>(null);

export function useCharacterSpeciesContext() {
  const context = useContext(CharacterSpecieContext);

  if (!context) {
    throw new Error(
      "useCharacterSpecieContext must be used within a CharacterSpecieProvider",
    );
  }
  return context;
}
