import { createContext, useContext } from "react";
import { CharacterClassContextProps } from "./useCharacterClassContext";

interface CharacterSpellContextProps extends CharacterClassContextProps {
  spellCastingMethod: "learned" | "prepared" | "spellbook";
  isSpellbookUser: boolean;
  isPreparedCaster: boolean;
}

export const CharacterSpellContext =
  createContext<CharacterSpellContextProps | null>(null);

export function useCharacterSpellContext() {
  const context = useContext(CharacterSpellContext);
  if (!context) {
    throw new Error(
      "useCharacterSpellContext must be used within a CharacterSpellProvider",
    );
  }
  return context;
}
