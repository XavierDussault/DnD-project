import { createContext, useContext } from "react";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import {
  CharacterClass,
  SubClass,
} from "~dtos/types/character-class.type";

export interface CharacterClassContextProps {
  readonly character?: Character;
  readonly classLevel: ClassLevel;
  readonly referenceClass?: CharacterClass;
  readonly subClass?: SubClass;
}

export const CharacterClassContext =
  createContext<CharacterClassContextProps | null>(null);

export function useCharacterClassContext() {
  const context = useContext(CharacterClassContext);

  if (!context) {
    throw new Error(
      "useCharacterClassContext must be used within a CharacterClassProvider",
    );
  }
  return context;
}
