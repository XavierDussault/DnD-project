import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import useInventory from "../../Equipment/hooks/useInventory";

function getEquippedItems(inventory: Inventory | undefined) {
  if (!inventory) {
    return [];
  }

  return inventory.items.filter((item) => item.isEquipped);
}

export default function useCharacterEquippedItems(character?: Character) {
  const {
    inventory,
    isPending: isInventoryPending,
    error: inventoryError,
  } = useInventory(character?.inventoryId);

  const equippedItems = useMemo<Inventory["items"]>(
    () => getEquippedItems(inventory),
    [inventory],
  );

  return {
    inventory,
    equippedItems,
    isInventoryPending,
    inventoryError,
  };
}
