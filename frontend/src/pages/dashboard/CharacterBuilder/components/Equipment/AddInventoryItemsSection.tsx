import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useState } from "react";
import { EQUIPMENT_2014 } from "~dtos/constants/equipment/2014_rules/equipment-2014";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentSectionIds } from ".";
import EquipmentCard from "./partials/EquipmentCard/EquipmentCard";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";

interface Props {
  readonly character?: Character;
  readonly sectionText: BuilderEquipmentText["addItems"];
  readonly lang: string;
}

export default function AddInventoryItemsSection({
  character,
  sectionText,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <EquipmentSectionHeader
        title={`${sectionText.tabTitle} (${
          character?.inventory.items.length ?? 0
        })`}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        {EQUIPMENT_2014.map((equipment, idx) => (
          <EquipmentCard
            key={`${equipment.name}-${idx}`}
            item={{ equipment, isEquipped: false, quantity: 0, chargeUsed: 0 }}
            lang={lang}
            text={sectionText.equipmentCard}
            sectionId={EquipmentSectionIds.ADD_ITEMS}
          />
        ))}
      </EquipmentSectionBody>
    </>
  );
}
