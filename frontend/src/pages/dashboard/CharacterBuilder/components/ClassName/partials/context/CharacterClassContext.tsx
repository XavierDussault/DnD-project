import { ReactNode, useMemo } from "react";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import { CharacterClassContext } from "../hooks/useCharacterClassContext";

interface ProviderProps {
  readonly character: Character;
  readonly classLevel: ClassLevel;
  readonly children: ReactNode;
}

export function CharacterClassProvider({
  character,
  classLevel,
  children,
}: ProviderProps) {
  const referenceClass = findReferenceClass(
    classLevel.name,
    classLevel.edition ?? 2014,
  );

  const subClassName =
    character?.choices.classSelection.find((choice) =>
      choice.id.includes("subclass."),
    )?.value ?? undefined;

  const subClass = referenceClass?.subclasses.find(
    (characterSubclass) => characterSubclass?.name === subClassName,
  );

  const contextValue = useMemo(
    () => ({ character, classLevel, referenceClass, subClass }),
    [character, classLevel, referenceClass, subClass],
  );

  return (
    <CharacterClassContext.Provider value={contextValue}>
      {children}
    </CharacterClassContext.Provider>
  );
}
