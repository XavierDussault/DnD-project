import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { CharacterEquipmentItem } from "../utils/equipmentUtils";
import useEquipmentQuantity from "./useEquipmentQuantity";

interface Props {
  item: CharacterEquipmentItem;
  isReadonly: boolean;
  actions: ReturnType<typeof useEquipmentInventoryActions>;
}

export default function useEquipmentActionsSection({
  item,
  isReadonly,
  actions,
}: Props) {
  const quantity = useEquipmentQuantity({
    item,
    isReadonly,
  });

  const handleAddClicked = () => {
    actions.onAddClicked(quantity.value);
    quantity.onChange(isReadonly ? 1 : quantity.value);
  };

  const canDisplayQuantity =
    (!isReadonly && item.equipment.canStack) || isReadonly;

  return {
    ...quantity,
    canDisplayQuantity,
    handleAddClicked,
  };
}
