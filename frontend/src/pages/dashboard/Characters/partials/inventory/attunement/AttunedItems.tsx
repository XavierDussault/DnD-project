import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterEquipmentItem } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { Character } from "~dtos/dto/character-dto";
import AttunedItem from "./AttunedItem";

interface Props {
  readonly character: Character;
  readonly attunedItems: CharacterEquipmentItem[];
  readonly text: CharacterSheetText["inventory"];
  readonly lang: string;
}

export default function AttunedItems({
  character,
  attunedItems,
  text,
  lang,
}: Props) {
  return (
    <div className="flex-1">
      <div className="mb-1.25 font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b]">
        {text.attunedItems}
      </div>
      <div className="pb-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <AttunedItem
            key={`attunedItem-${index}`}
            character={character}
            item={attunedItems.at(index)}
            text={text}
            lang={lang}
          />
        ))}
      </div>
    </div>
  );
}
