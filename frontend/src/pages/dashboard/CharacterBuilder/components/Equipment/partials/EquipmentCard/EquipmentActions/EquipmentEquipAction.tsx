import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import {
  canEquipItem,
  CharacterEquipmentItem,
} from "../../../utils/equipmentUtils";
import EquipmentToggleButton from "./EquipmentToggleButton";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly labels: {
    equip: string;
    unequip: string;
  };
  readonly actions: ReturnType<typeof useEquipmentInventoryActions>;
}

export default function EquipmentEquipAction({ item, labels, actions }: Props) {
  return (
    canEquipItem(item) && (
      <EquipmentToggleButton
        isActive={item.item.isEquipped}
        activeLabel={labels.unequip}
        inactiveLabel={labels.equip}
        onToggle={
          item.item.isEquipped
            ? actions.onUnequipClicked
            : actions.onEquipClicked
        }
      />
    )
  );
}
