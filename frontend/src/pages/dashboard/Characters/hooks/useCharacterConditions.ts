// useCharacterConditions.ts
import { useMemo } from "react";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Condition } from "~dtos/enums/conditions";

export default function useCharacterConditions(characterSheet: CharacterSheet) {
  const conditions = characterSheet.conditions;

  return useMemo(() => {
    const activeConditions = Object.values(Condition).filter(
      (condition) => conditions[condition],
    );

    return {
      activeConditions,
      exhaustionLevel: conditions.exhaustionLevel,
    };
  }, [conditions]);
}
