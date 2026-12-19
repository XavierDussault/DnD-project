import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import {
  ContainerGroup,
  getEquipmentName,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import SummarySubSection from "../../summary/SummarySubSection";
import EquipmentContainerTable from "./EquipmentContainerTable";

interface Props {
  readonly character: Character;
  readonly inventoryId: string;
  readonly equippedItems: Inventory["items"];
  readonly visibleContainerGroups: ContainerGroup[];
  readonly text: CharacterInventoryText;
  readonly lang: string;
}

export default function EquipmentSection({
  character,
  inventoryId,
  equippedItems,
  visibleContainerGroups,
  text,
  lang,
}: Props) {
  const { updateItem } = useInventory(inventoryId);

  return (
    <SummarySubSection sectionTitle={text.tabs.equipment}>
      {visibleContainerGroups.map((container) => (
        <EquipmentContainerTable
          key={container.id}
          character={character}
          equippedItems={equippedItems}
          name={
            container.equipment
              ? getEquipmentName(container.equipment, lang, text.equipmentNames)
              : text.equipment
          }
          container={container}
          text={text}
          lang={lang}
          onEquippedChange={(itemId, isEquipped) =>
            updateItem({
              itemId,
              isEquipped,
              inventoryId,
            })
          }
        />
      ))}
    </SummarySubSection>
  );
}
