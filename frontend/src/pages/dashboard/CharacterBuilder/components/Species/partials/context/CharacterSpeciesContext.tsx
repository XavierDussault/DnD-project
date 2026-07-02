import useCharacterSpecies from "@/pages/dashboard/Characters/hooks/useCharacterSpecies";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSpecieContext } from "../hooks/useCharacterSpeciesContext";

interface ProviderProps extends React.PropsWithChildren {
  readonly character?: Character;
}

export function CharacterSpeciesProvider({
  character = undefined,
  children,
}: Readonly<ProviderProps>) {
  const { referenceSpecies, parentSpecies } = useCharacterSpecies(character);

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
