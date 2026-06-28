import { createContext, useContext } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Specie, SpecieCore } from "~dtos/types/species.type";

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
