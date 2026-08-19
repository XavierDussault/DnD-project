import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ToggableBody from "../../../ToggableBody";
import { EquipmentSectionIds } from "../../utils/equipment-section-ids";
import { CharacterEquipmentItem } from "../../utils/equipmentUtils";
import EquipmentDescription from "./EquipmentDescription";
import EquipmentHeader from "./EquipmentHeader";

export interface EquipmentCardProps {
  readonly item: CharacterEquipmentItem;
  readonly character: Character;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText;
  readonly lang: string;
  readonly sectionId: EquipmentSectionIds;
}

export default function EquipmentCard({
  item,
  character,
  isReadonly = true,
  text,
  lang,
  sectionId,
}: EquipmentCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const {
    onAddClicked,
    onRemoveClicked,
    onEquipClicked,
    onUnequipClicked,
    onChargeUpdated,
  } = useEquipmentInventoryActions(character, item, text);

  return (
    <div className="my-2.5">
      <EquipmentHeader
        character={character}
        item={item}
        isOpen={isOpen}
        onOpen={(value: boolean) => setIsOpen(value)}
        text={text}
        isReadonly={isReadonly}
        lang={lang}
        onAddClicked={() => onAddClicked(1)}
        onEquipClicked={onEquipClicked}
        onUnequipClicked={onUnequipClicked}
        sectionId={sectionId}
      />
      <ToggableBody isOpen={isOpen}>
        <EquipmentDescription
          item={item}
          character={character}
          lang={lang}
          isReadonly={isReadonly}
          text={text}
          onAddClicked={(amountToAdd) => onAddClicked(amountToAdd)}
          onRemoveClicked={onRemoveClicked}
          onEquipClicked={onEquipClicked}
          onUnequipClicked={onUnequipClicked}
          onChargeUpdated={onChargeUpdated}
        />
      </ToggableBody>
    </div>
  );
}
