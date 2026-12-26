import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { getFeatureSpellAvailability } from "../../../utils/featureSpellUtils";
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

export function useSpellSourceAvailability(
  spellSource: SpellAttackSource,
  character: Character,
  equippedItems: Inventory["items"],
  spellLevel: number,
  pactMagic: SpellAvailability,
): SpellAvailability {
  const equipmentAvailability = useSpellEquipmentAvailability(
    spellSource,
    character,
    equippedItems,
  );

  return useMemo(
    () =>
      spellSource.featureSpellConfig
        ? getFeatureSpellAvailability(
            spellSource,
            character,
            equippedItems,
            spellLevel,
            pactMagic,
          )
        : equipmentAvailability,
    [
      character,
      equipmentAvailability,
      equippedItems,
      pactMagic,
      spellLevel,
      spellSource,
    ],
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
