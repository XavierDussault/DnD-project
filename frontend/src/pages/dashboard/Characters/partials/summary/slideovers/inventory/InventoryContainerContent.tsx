import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import { CharacterEquipmentItem } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { Character } from "~dtos/dto/character-dto";
import ContainerContentItem from "./container/ContainerContentItem";

interface Props {
  readonly character: Character;
  readonly items: CharacterEquipmentItem[];
  readonly name: string;
  readonly text: CharacterInventoryText["slideover"];
  readonly lang: string;
}

export default function InventoryContainerContent({
  character,
  items,
  name,
  text,
  lang,
}: Props) {
  return (
    <div>
      {items.length ? (
        items.map((containerItem) => (
          <ContainerContentItem
            key={containerItem.item.id}
            character={character}
            item={containerItem}
            lang={lang}
            text={text.addItems.equipmentCard}
            enableMoveAction
          />
        ))
      ) : (
        <div className="mt-2 text-center text-xs italic">
          {` ${text.noContents} ${name}.`}
        </div>
      )}
    </div>
  );
}
