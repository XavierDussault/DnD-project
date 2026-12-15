import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import EquipmentDescription from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentDescription";
import { CharacterEquipmentItem } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";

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

  return (
    <div className="mt-2">
      <EquipmentDescription
        item={liveItem}
        character={character}
        lang={lang}
        isReadonly={false}
        text={text}
        mode={DisplayMode.COMPACT}
      />
    </div>
  );
}
