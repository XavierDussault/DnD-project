import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSpecieContext } from "../hooks/useCharacterSpecieContext";
import {
  findParentSpecie,
  findReferenceSpecie,
} from "~dtos/utils/speciesUtils";

interface ProviderProps {
  readonly character?: Character;
  readonly children: JSX.Element | JSX.Element[];
}

export function CharacterSpecieProvider({
  character = undefined,
  children,
}: ProviderProps) {
  const referenceSpecie = character?.species
    ? findReferenceSpecie(
        character?.species?.name,
        character?.species?.edition ?? 2014,
      )
    : undefined;

  const parentSpecie = character?.species
    ? findParentSpecie(
        character?.species?.name,
        character?.species?.edition ?? 2014,
      )
    : undefined;

  const contextValue = useMemo(
    () => ({ character, referenceSpecie, parentSpecie }),
    [character, referenceSpecie, parentSpecie],
  );

  return (
    <CharacterSpecieContext.Provider value={contextValue}>
      {children}
    </CharacterSpecieContext.Provider>
  );
}
