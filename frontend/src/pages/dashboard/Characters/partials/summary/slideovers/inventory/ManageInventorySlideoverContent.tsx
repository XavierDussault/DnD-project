import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import AddInventoryItemsSection from "@/pages/dashboard/CharacterBuilder/components/Equipment/AddInventoryItemsSection";
import {
  ContainerGroup,
  getEquipmentName,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { Character } from "~dtos/dto/character-dto";
import InventoryContainer from "./InventoryContainer";

interface Props {
  readonly character: Character;
  readonly containerGroups: ContainerGroup[];
  readonly lang: string;
  readonly text: CharacterInventoryText["slideover"];
}

export default function ManageInventorySlideoverContent({
  character,
  containerGroups,
  lang,
  text,
}: Props) {
  console.log(containerGroups);

  return (
    <div className="mt-2 flex flex-col gap-1">
      <AddInventoryItemsSection
        character={character}
        sectionText={text.addItems}
        lang={lang}
        mode={DisplayMode.COMPACT}
      />

      <h2>{text.myInventory}</h2>

      {containerGroups.map((containerGroup) => (
        <InventoryContainer
          key={containerGroup.id}
          character={character}
          containerGroup={containerGroup}
          name={
            containerGroup.equipment
              ? getEquipmentName(
                  containerGroup.equipment,
                  lang,
                  text.addItems.equipmentCard.header.names,
                )
              : text.equipment
          }
          text={text}
          lang={lang}
        />
      ))}
    </div>
  );
}
