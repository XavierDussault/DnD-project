import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { toastSuccess } from "@/utils/notification";
import { Character } from "~dtos/dto/character-dto";
import { CharacterEquipmentItem } from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";

function actionOnItem(
  item?: CharacterEquipmentItem,
  action?: (itemId: string) => void,
) {
  if (!item) {
    return;
  }

  if (action) {
    action(item.item.id);
  }
}

export function useEquipmentInventoryActions(
  character: Character,
  item: CharacterEquipmentItem | undefined,
  text: Pick<EquipmentCardText, "itemUpdated" | "itemsAdded">,
) {
  const { addItem, removeItem, updateItem } = useInventory(
    character?.inventoryId,
  );

  const inventoryId = character?.inventoryId ?? "";

  const onAddClicked = (amountToAdd: number) => {
    const itemId = item?.item?.id;
    if (itemId) {
      updateItem(
        { itemId, inventoryId, quantity: amountToAdd },
        { onSuccess: () => toastSuccess(text.itemUpdated) },
      );
      return;
    }

    if (!item) {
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
    actionOnItem(item, (itemId) => removeItem(itemId));
  };

  const onEquipClicked = () => {
    actionOnItem(item, (itemId) =>
      updateItem({ itemId, inventoryId, isEquipped: true }),
    );
  };

  const onUnequipClicked = () => {
    actionOnItem(item, (itemId) =>
      updateItem({ itemId, inventoryId, isEquipped: false }),
    );
  };

  const onAttuneClicked = () => {
    actionOnItem(item, (itemId) =>
      updateItem({ itemId, inventoryId, isAttuned: true }),
    );
  };

  const onUnattuneClicked = () => {
    actionOnItem(item, (itemId) =>
      updateItem({ itemId, inventoryId, isAttuned: false }),
    );
  };

  const onChargeUpdated = (chargeUsed: number) => {
    actionOnItem(item, (itemId) =>
      updateItem({ itemId, chargeUsed, inventoryId }),
    );
  };

  const onMoveToContainerClicked = (containerId: string) => {
    actionOnItem(item, (itemId) =>
      updateItem({ itemId, inventoryId, newParentId: containerId }),
    );
  };

  return {
    onAddClicked,
    onRemoveClicked,
    onEquipClicked,
    onUnequipClicked,
    onAttuneClicked,
    onUnattuneClicked,
    onChargeUpdated,
    onMoveToContainerClicked,
  };
}
