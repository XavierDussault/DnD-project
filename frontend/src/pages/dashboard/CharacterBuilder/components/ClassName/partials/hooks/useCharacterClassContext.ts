import { createContext, useContext } from "react";
import {
  CharacterClass,
  SubClass,
} from "~dtos/constants/classes/character-class";
import { Character, ClassLevel } from "~dtos/dto/character-dto";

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
