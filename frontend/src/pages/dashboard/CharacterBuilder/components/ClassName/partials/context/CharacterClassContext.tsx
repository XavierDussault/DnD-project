import { useMemo } from "react";
import { findReferenceClass } from "~dtos/constants/classes/utils/utils";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { CharacterClassContext } from "../hooks/useCharacterClassContext";

interface ProviderProps {
  readonly character?: Character;
  readonly classLevel: ClassLevel;
  readonly children: JSX.Element | JSX.Element[];
}

export function CharacterClassProvider({
  character = undefined,
  classLevel,
  children,
}: ProviderProps) {
  const referenceClass = findReferenceClass(
    classLevel.name,
    classLevel.edition ?? 2014,
  );

  const contextValue = useMemo(
    () => ({ character, classLevel, referenceClass }),
    [character, classLevel, referenceClass],
  );

  return (
    <CharacterClassContext.Provider value={contextValue}>
      {children}
    </CharacterClassContext.Provider>
  );
}
