import { createContext, useContext } from "react";
import { Specie, SpecieCore } from "~dtos/constants/species/species";
import { Character } from "~dtos/dto/character-dto";

export interface CharacterSpecieContextProps {
  readonly character?: Character;
  readonly referenceSpecies?: SpecieCore;
  readonly parentSpecies?: Specie;
}

export const CharacterSpecieContext =
  createContext<CharacterSpecieContextProps | null>(null);

export function useCharacterSpecieContext() {
  const context = useContext(CharacterSpecieContext);

  if (!context) {
    throw new Error(
      "useCharacterSpecieContext must be used within a CharacterSpecieProvider",
    );
  }
  return context;
}
