import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { toastSuccess } from "@/utils/notification";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ToggableBody from "../../../ToggableBody";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";
import { EquipmentSectionIds } from "../../utils/equipment-section-ids";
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
  const { id: itemId } = item.item;

  const handleOnAddClicked = (amountToAdd: number) => {
    itemId
      ? updateItem(
          {
            itemId,
            inventoryId: character?.inventoryId ?? "",
            quantity: amountToAdd,
          },
          {
            onSuccess: () => {
              toastSuccess(text.itemUpdated);
            },
          },
        )
      : addItem(
          {
            inventoryId: character?.inventoryId ?? "",
            quantity: amountToAdd,
            hasUses: item.equipment.uses !== undefined,
            isContainer: item.equipment.isContainer,
            name: item.equipment.name,
            buff: item.equipment.buff,
          },
          {
            onSuccess: () => {
              toastSuccess(text.itemsAdded);
            },
          },
        );
  };

  const handleOnRemoveClicked = () => {
    removeItem(itemId);
    console.info(`Remove ${item.equipment.name} from character.inventory`);
  };

  const handleOnEquipClicked = () => {
    updateItem({
      itemId,
      inventoryId: character?.inventoryId ?? "",
      isEquipped: true,
    });
  };

  const handleOnUnequipClicked = () => {
    updateItem({
      itemId,
      inventoryId: character?.inventoryId ?? "",
      isEquipped: false,
    });
  };

  const handleUpdateCharges = (chargeUsed: number) => {
    updateItem({
      itemId,
      chargeUsed,
      inventoryId: character?.inventoryId ?? "",
    });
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
          onChargeUpdated={handleUpdateCharges}
        />
      </ToggableBody>
    </div>
  );
}
