import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { CharacterEquipmentItem } from "../../../utils/equipmentUtils";
import EquipmentToggleButton from "./EquipmentToggleButton";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly canAttuneMoreItems: boolean;
  readonly labels: {
    attune: string;
    unattune: string;
  };
  readonly actions: ReturnType<typeof useEquipmentInventoryActions>;
}

export default function EquipmentAttuneAction({
  item,
  canAttuneMoreItems,
  labels,
  actions,
}: Props) {
  const { isEquipped, isAttuned } = item.item;

  const displayAttunementButton =
    (item.equipment.requireAttunement.needsAttunement &&
      canAttuneMoreItems &&
      isEquipped) ||
    isAttuned;
  return (
    displayAttunementButton && (
      <EquipmentToggleButton
        isActive={isAttuned}
        activeLabel={labels.unattune}
        inactiveLabel={labels.attune}
        onToggle={
          isAttuned ? actions.onUnattuneClicked : actions.onAttuneClicked
        }
      />
    )
  );
}
