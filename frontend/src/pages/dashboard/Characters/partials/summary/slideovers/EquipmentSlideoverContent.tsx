import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import EquipmentDescription from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentDescription";
import { CharacterEquipmentItem } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { useEquipmentInventoryActions } from "../../../hooks/useEquipmentInventoryActions";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly lang: string;
  readonly text: EquipmentCardText;
}

export default function EquipmentSlideoverContent({
  character,
  item,
  lang,
  text,
}: Props) {
  const { inventory } = useInventory(character?.inventoryId);

  const liveItem = useMemo(() => {
    if (!item.item.id) {
      return item;
    }
    const freshInventoryItem = inventory?.items.find(
      (i) => i.id === item.item.id,
    );
    return freshInventoryItem ? { ...item, item: freshInventoryItem } : item;
  }, [item, inventory]);

  const {
    onAddClicked,
    onRemoveClicked,
    onEquipClicked,
    onUnequipClicked,
    onChargeUpdated,
  } = useEquipmentInventoryActions(character, liveItem, text);

  return (
    <div className="mt-2">
      <EquipmentDescription
        item={liveItem}
        character={character}
        lang={lang}
        isReadonly={false}
        text={text}
        onAddClicked={onAddClicked}
        onRemoveClicked={onRemoveClicked}
        onEquipClicked={onEquipClicked}
        onUnequipClicked={onUnequipClicked}
        onChargeUpdated={onChargeUpdated}
      />
    </div>
  );
}
