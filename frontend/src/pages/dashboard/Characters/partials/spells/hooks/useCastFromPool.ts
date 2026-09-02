import { useCallback } from "react";
import { Character } from "~dtos/dto/character-dto";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import useCharacter from "../../../hooks/useCharacter";

export function useCastFromPool(character: Character, spellLevel: number) {
  const { updateSpellSlotsUsage } = useCharacter(character.id);

  return useCallback(
    (poolType: SpellSlotPoolType, usedSlots: number) => {
      updateSpellSlotsUsage({ spellLevel, poolType, usedSlots });
    },
    [spellLevel, updateSpellSlotsUsage],
  );
}
