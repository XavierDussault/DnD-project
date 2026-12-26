import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import EquipmentDescription from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentDescription";
import { CharacterEquipmentItem } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import ToggableBody from "@/pages/dashboard/CharacterBuilder/components/ToggableBody";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ContainerItemHeader from "./ContainerItemHeader";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly lang: string;
  readonly text: EquipmentCardText;
  readonly enableMoveAction?: boolean;
}

export default function ContainerContentItem({
  character,
  item,
  lang,
  text,
  enableMoveAction = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="my-1.5">
      <ContainerItemHeader
        text={text}
        character={character}
        item={item}
        lang={lang}
        isOpen={isOpen}
        onOpen={setIsOpen}
        enableMoveAction={enableMoveAction}
      />
      <ToggableBody isOpen={isOpen} mode={DisplayMode.COMPACT}>
        <EquipmentDescription
          text={text}
          character={character}
          item={item}
          lang={lang}
          isReadonly={false}
          mode={DisplayMode.COMPACT}
        />
      </ToggableBody>
    </div>
  );
}
