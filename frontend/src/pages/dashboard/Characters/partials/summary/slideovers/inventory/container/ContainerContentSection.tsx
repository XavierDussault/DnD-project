import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import EquipmentSectionBody from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentSectionBody";
import EquipmentSectionHeader from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentSectionHeader";
import { ContainerGroup } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ContainerContentItem from "./ContainerContentItem";

interface Props {
  readonly character: Character;
  readonly containerGroup: ContainerGroup;
  readonly name: string;
  readonly lang: string;
  readonly text: CharacterInventoryText["slideover"];
}

export default function ContainerContentSection({
  character,
  containerGroup,
  name,
  lang,
  text,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <EquipmentSectionHeader
        title={`${text.contents} (${containerGroup.items.length})`}
        endContent={`${containerGroup.weight} lbs`}
        isOpen={isOpen}
        onOpen={setIsOpen}
        mode={DisplayMode.COMPACT}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        <div className="my-2.5">
          <div>
            {containerGroup.items ? (
              containerGroup.items.map((item) => (
                <ContainerContentItem
                  key={item.item.id}
                  character={character}
                  item={item}
                  lang={lang}
                  text={text.addItems.equipmentCard}
                />
              ))
            ) : (
              <div className="mt-2 text-center text-xs italic">
                {` ${text.noContents} ${name}.`}
              </div>
            )}
          </div>
        </div>
      </EquipmentSectionBody>
    </>
  );
}
