import { useMemo } from "react";
import { useCharacterClassContext } from "../hooks/useCharacterClassContext";
import { CharacterSpellContext } from "../hooks/useCharacterSpellContext";

export function CharacterSpellProvider({
  children,
}: Readonly<{
  children: JSX.Element | JSX.Element[];
}>) {
  const { referenceClass, character, classLevel } = useCharacterClassContext();

  const spellCastingMethod = referenceClass?.spellCastingMethod || "learned";
  const isSpellbookUser = spellCastingMethod === "spellbook";
  const isPreparedCaster = spellCastingMethod === "prepared";

  const contextValue = useMemo(
    () => ({
      spellCastingMethod,
      isSpellbookUser,
      isPreparedCaster,
      character,
      classLevel,
      referenceClass,
    }),
    [
      spellCastingMethod,
      isSpellbookUser,
      isPreparedCaster,
      character,
      classLevel,
      referenceClass,
    ],
  );

  return (
    <CharacterSpellContext.Provider value={contextValue}>
      {children}
    </CharacterSpellContext.Provider>
  );
}
