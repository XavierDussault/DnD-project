import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import {
  SpellAvailability,
  SpellSlotAvailability,
  getEquipmentSpellAvailability,
  getSpellSlotAvailability,
} from "../../../utils/spellsUtils";
import { SpellAttackSource } from "../../actions/attackTable/SpellAttack";
import useSpellcastingSlots from "./useSpellcastingSlots";

export function useSpellEquipmentAvailability(
  spellSource: SpellAttackSource,
  character: Character,
  equippedItems: Inventory["items"],
): SpellAvailability {
  return useMemo(
    () =>
      getEquipmentSpellAvailability(
        spellSource.equipmentSpellConfig,
        character,
        equippedItems,
        spellSource.sourceEquipment,
      ),
    [spellSource, character, equippedItems],
  );
}

export function useSpellSlotAvailability(
  character: Character,
  spellLevel: number,
): SpellSlotAvailability {
  const { spellSlots, pactSlots } = useSpellcastingSlots(character);

  return useMemo(
    () =>
      getSpellSlotAvailability(character, spellSlots, pactSlots, spellLevel),
    [character, spellSlots, pactSlots, spellLevel],
  );
}
