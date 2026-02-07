import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { useState } from "react";
import { EquipmentSectionIds } from "../..";
import ToggableBody from "../../../ToggableBody";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";
import EquipmentDescription from "./EquipmentDescription";
import EquipmentHeader from "./EquipmentHeader";

export interface EquipmentCardProps {
  readonly item: CharacterEquipmentItem;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText;
  readonly lang: string;
  readonly sectionId: EquipmentSectionIds;
}

export default function EquipmentCard({
  item,
  isReadonly = true,
  text,
  lang,
  sectionId,
}: EquipmentCardProps) {
  const [isOpen, setIsOpen] = useState(false);


    const handleOnAddClicked = (amountToAdd: number) => {
    console.info(`Add ${amountToAdd} ${item.equipment.name} to character.inventory`);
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
        onAddClicked={()=> handleOnAddClicked(1)}
        onEquipClicked={handleOnEquipClicked}
        onUnequipClicked={handleOnUnequipClicked}
        sectionId={sectionId}
      />
      <ToggableBody isOpen={isOpen}>
        <EquipmentDescription
          item={item}
          lang={lang}
          isReadonly={isReadonly}
          text={text.description}
          onAddClicked={(amountToAdd) => handleOnAddClicked(amountToAdd)}
          onRemoveClicked={handleOnRemoveClicked}
          onEquipClicked={handleOnEquipClicked}
          onUnequipClicked={handleOnUnequipClicked}
        />
      </ToggableBody>
    </div>
  );
}
