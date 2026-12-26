import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { mapToCharacterEquipmentItem } from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";
import useInventory from "../../Equipment/hooks/useInventory";

function getEquippedItems(inventory: Inventory | undefined) {
  if (!inventory) {
    return [];
  }

  return inventory.items.filter((item) => item.isEquipped);
}

export default function useCharacterEquippedItems(character: Character) {
  const {
    inventory,
    isPending: isInventoryPending,
    error: inventoryError,
  } = useInventory(character?.inventoryId);

  const equippedItems = useMemo<Inventory["items"]>(
    () => getEquippedItems(inventory),
    [inventory],
  );

  const allInventoryItems = useMemo(
    () => mapToCharacterEquipmentItem(inventory?.items ?? []),
    [inventory?.items],
  );

  const attunedItems = useMemo(
    () => allInventoryItems.filter((item) => item.item.isAttuned),
    [allInventoryItems],
  );

  const canAttuneMoreItems = useMemo(
    () => attunedItems.length < 3,
    [attunedItems],
  );

  return {
    inventory,
    equippedItems,
    isInventoryPending,
    inventoryError,
    allInventoryItems,
    attunedItems,
    canAttuneMoreItems,
  };
}
