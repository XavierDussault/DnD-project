import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import AddInventoryItemsSection from "@/pages/dashboard/CharacterBuilder/components/Equipment/AddInventoryItemsSection";
import EquipmentDeleteAction from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentActions/EquipmentDeleteAction";
import EquipmentEquipAction from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentActions/EquipmentEquipAction";
import EquipmentDescriptionBody from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentDescriptionBody";
import EquipmentSectionBody from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentSectionBody";
import EquipmentSectionHeader from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentSectionHeader";
import {
  CharacterEquipmentItem,
  ContainerGroup,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ContainerContentSection from "./ContainerContentSection";

interface Props {
  readonly character: Character;
  readonly item?: CharacterEquipmentItem;
  readonly containerGroup: ContainerGroup;
  readonly name: string;
  readonly lang: string;
  readonly text: CharacterInventoryText["slideover"];
}

export default function ContainerSlideoverContent({
  character,
  item = undefined,
  containerGroup,
  name,
  lang,
  text,
}: Props) {
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);

  const actionsText = text.addItems.equipmentCard.description.actions;
  const actions = useEquipmentInventoryActions(
    character,
    item,
    text.addItems.equipmentCard,
  );
  return (
    <div className="mt-2 flex flex-col gap-1">
      {item && (
        <>
          <EquipmentSectionHeader
            title={text.itemDescription}
            endContent={`${0} lbs`}
            isOpen={isAddItemOpen}
            onOpen={setIsAddItemOpen}
            mode={DisplayMode.COMPACT}
          />
          <EquipmentSectionBody isOpen={isAddItemOpen}>
            <EquipmentDescriptionBody
              character={character}
              item={item}
              text={text.addItems.equipmentCard}
              lang={lang}
              isReadonly={false}
              mode={DisplayMode.COMPACT}
            />
          </EquipmentSectionBody>
        </>
      )}

      <AddInventoryItemsSection
        character={character}
        sectionText={text.addItems}
        lang={lang}
        mode={DisplayMode.COMPACT}
      />

      <ContainerContentSection
        character={character}
        containerGroup={containerGroup}
        name={name}
        lang={lang}
        text={text}
      />

      {item && (
        <div className="relative mt-2.5 flex flex-wrap justify-center gap-2 pt-2.5">
          <EquipmentEquipAction
            item={item}
            labels={actionsText}
            actions={actions}
          />
          <EquipmentDeleteAction
            label={actionsText.delete}
            onRemove={actions.onRemoveClicked}
          />
        </div>
      )}
    </div>
  );
}
