import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import EquipmentSectionBody from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentSectionBody";
import EquipmentSectionHeader from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentSectionHeader";
import { ContainerGroup } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import InventoryContainerContent from "./InventoryContainerContent";
import InventoryContainerDetails from "./InventoryContainerDetails";

interface Props {
  readonly character: Character;
  readonly containerGroup: ContainerGroup;
  readonly name: string;
  readonly text: CharacterInventoryText["slideover"];
  readonly lang: string;
}

export default function InventoryContainer({
  character,
  containerGroup,
  name,
  text,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-1.5">
      <EquipmentSectionHeader
        title={`${name} (${containerGroup.items.length})`}
        endContent={`${containerGroup.weight} lbs`}
        isOpen={isOpen}
        onOpen={setIsOpen}
        mode={DisplayMode.COMPACT}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        <div className="my-2.5">
          {containerGroup.item && (
            <InventoryContainerDetails
              character={character}
              item={containerGroup.item}
              text={text}
              lang={lang}
            />
          )}
          <InventoryContainerContent
            character={character}
            items={containerGroup.items}
            name={name}
            text={text}
            lang={lang}
          />
        </div>
      </EquipmentSectionBody>
    </div>
  );
}
