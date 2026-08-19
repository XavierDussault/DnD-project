import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { toastSuccess } from "@/utils/notification";
import { Character } from "~dtos/dto/character-dto";
import { CharacterEquipmentItem } from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";

export function useEquipmentInventoryActions(
  character: Character,
  item: CharacterEquipmentItem,
  text: Pick<EquipmentCardText, "itemUpdated" | "itemsAdded">,
) {
  const { addItem, removeItem, updateItem } = useInventory(
    character?.inventoryId,
  );
  const { id: itemId } = item.item;
  const inventoryId = character?.inventoryId ?? "";

  const onAddClicked = (amountToAdd: number) => {
    if (itemId) {
      updateItem(
        { itemId, inventoryId, quantity: amountToAdd },
        { onSuccess: () => toastSuccess(text.itemUpdated) },
      );
      return;
    }

    addItem(
      {
        inventoryId,
        quantity: amountToAdd,
        hasUses: item.equipment.uses !== undefined,
        isContainer: item.equipment.isContainer,
        name: item.equipment.name,
        buff: item.equipment.buff,
      },
      { onSuccess: () => toastSuccess(text.itemsAdded) },
    );
  };

  const onRemoveClicked = () => {
    removeItem(itemId);
  };

  const onEquipClicked = () => {
    updateItem({ itemId, inventoryId, isEquipped: true });
  };

  const onUnequipClicked = () => {
    updateItem({ itemId, inventoryId, isEquipped: false });
  };

  const onChargeUpdated = (chargeUsed: number) => {
    updateItem({ itemId, chargeUsed, inventoryId });
  };

  return {
    onAddClicked,
    onRemoveClicked,
    onEquipClicked,
    onUnequipClicked,
    onChargeUpdated,
  };
}
