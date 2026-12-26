import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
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
  readonly mode?: DisplayMode;
}

export default function EquipmentCard({
  item,
  character,
  isReadonly = true,
  text,
  lang,
  sectionId,
  mode = DisplayMode.REGULAR,
}: EquipmentCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { onAddClicked, onEquipClicked, onUnequipClicked } =
    useEquipmentInventoryActions(character, item, text);

  return (
    <div className={mode === DisplayMode.REGULAR ? "my-2.5" : "my-1.5"}>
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
        mode={mode}
      />
      <ToggableBody isOpen={isOpen} mode={mode}>
        <EquipmentDescription
          item={item}
          character={character}
          lang={lang}
          isReadonly={isReadonly}
          text={text}
          mode={mode}
        />
      </ToggableBody>
    </div>
  );
}
