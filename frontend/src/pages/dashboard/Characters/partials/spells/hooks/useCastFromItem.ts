import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { useCallback } from "react";
import { Character } from "~dtos/dto/character-dto";
import { SpellAvailability } from "../../../utils/spellsUtils";
import { SpellAttackSource } from "../../actions/attackTable/SpellAttack";

export function useCastFromItem(
  character: Character,
  equipmentSpellConfig: SpellAttackSource["equipmentSpellConfig"],
  spellAvailability: SpellAvailability,
) {
  const { updateItem } = useInventory(character.inventoryId);

  return useCallback(() => {
    if (equipmentSpellConfig?.itemId) {
      const used =
        (spellAvailability.maxCharges ?? 0) -
        (spellAvailability.remainingCharges ?? 0);

      updateItem({
        inventoryId: character.inventoryId,
        itemId: equipmentSpellConfig.itemId,
        chargeUsed: used + equipmentSpellConfig.cost,
      });
    }
  }, [
    character.inventoryId,
    equipmentSpellConfig,
    spellAvailability,
    updateItem,
  ]);
}
