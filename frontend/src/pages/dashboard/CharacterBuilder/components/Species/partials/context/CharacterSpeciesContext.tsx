import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSpecieContext } from "../hooks/useCharacterSpeciesContext";
import { findGlobalSpecies } from "~dtos/utils/speciesUtils";

interface ProviderProps extends React.PropsWithChildren {
  readonly character?: Character;
}

export function CharacterSpeciesProvider({
  character = undefined,
  children,
}: ProviderProps) {
  const { referenceSpecies, parentSpecies } = character?.species
    ? findGlobalSpecies(character.species)
    : { referenceSpecies: null, parentSpecies: null };

  const contextValue = useMemo(
    () => ({ character, referenceSpecies, parentSpecies }),
    [character, referenceSpecies, parentSpecies],
  );

  return (
    <CharacterSpecieContext.Provider value={contextValue}>
      {children}
    </CharacterSpecieContext.Provider>
  );
}
