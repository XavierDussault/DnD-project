import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterEquipmentItem } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { Character } from "~dtos/dto/character-dto";
import AttunableItem from "./AttunableItem";

interface Props {
  readonly character: Character;
  readonly attunableItems: CharacterEquipmentItem[];
  readonly canAttune: boolean;
  readonly text: CharacterSheetText["inventory"];
  readonly lang: string;
  readonly onAttunedChange: (itemId: string, isAttuned: boolean) => void;
}

export default function ItemsToAttune({
  character,
  attunableItems,
  canAttune,
  text,
  lang,
  onAttunedChange,
}: Props) {
  return (
    <div className="flex-1">
      <div className="mb-1.25 font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b]">
        {text.itemsRequiringAttunement}
      </div>
      <div className="pb-2">
        {attunableItems.length > 0
          ? attunableItems.map((item) => (
              <AttunableItem
                key={item.item.id}
                character={character}
                item={item}
                onAttunedChange={(isAttuned) =>
                  onAttunedChange(item.item.id, isAttuned)
                }
                canAttune={item.item.isAttuned || canAttune}
                text={text}
                lang={lang}
              />
            ))
          : text.noItemsToAttune}
      </div>
    </div>
  );
}
