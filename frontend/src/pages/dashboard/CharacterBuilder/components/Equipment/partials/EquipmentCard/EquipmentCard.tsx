import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentSectionIds } from "../..";
import ToggableBody from "../../../ToggableBody";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";
import EquipmentDescription from "./EquipmentDescription";
import EquipmentHeader from "./EquipmentHeader";

export interface EquipmentCardProps {
  readonly item: CharacterEquipmentItem;
  readonly character?: Character;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText;
  readonly lang: string;
  readonly sectionId: EquipmentSectionIds;
}

export default function EquipmentCard({
  item,
  character = undefined,
  isReadonly = true,
  text,
  lang,
  sectionId,
}: EquipmentCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { addItem, removeItem, updateItem } = useInventory(
    character?.inventoryId,
  );

  const handleOnAddClicked = (amountToAdd: number) => {
    addItem({
      inventoryId: character?.inventoryId ?? "",
      quantity: amountToAdd,
      hasUses: item.equipment.uses !== undefined,
      isContainer: item.equipment.isContainer,
      name: item.equipment.name,
      buff: item.equipment.buff,
    });
    console.info(
      `Add ${amountToAdd} ${item.equipment.name} to character.inventory`,
    );
  };

  const handleOnRemoveClicked = () => {
    console.info(`Remove ${item.equipment.name} from character.inventory`);
  };

  const handleOnEquipClicked = () => {
    console.info(`Equip ${item.equipment.name} to character.equipment`);
  };

  const handleOnUnequipClicked = () => {
    console.info(`Unequip ${item.equipment.name} from character.equipment`);
  };

  return (
    <div className="my-2.5">
      <EquipmentHeader
        item={item}
        isOpen={isOpen}
        onOpen={(value: boolean) => setIsOpen(value)}
        text={text}
        isReadonly={isReadonly}
        lang={lang}
        onAddClicked={() => handleOnAddClicked(1)}
        onEquipClicked={handleOnEquipClicked}
        onUnequipClicked={handleOnUnequipClicked}
        sectionId={sectionId}
      />
      <ToggableBody isOpen={isOpen}>
        <EquipmentDescription
          item={item}
          character={character}
          lang={lang}
          isReadonly={isReadonly}
          text={text}
          onAddClicked={(amountToAdd) => handleOnAddClicked(amountToAdd)}
          onRemoveClicked={handleOnRemoveClicked}
          onEquipClicked={handleOnEquipClicked}
          onUnequipClicked={handleOnUnequipClicked}
        />
      </ToggableBody>
    </div>
  );
}
