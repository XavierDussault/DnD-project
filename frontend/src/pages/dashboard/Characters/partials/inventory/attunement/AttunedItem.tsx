import AttunementFrame from "@/assets/frame/AttunementFrame.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import {
  CharacterEquipmentItem,
  getEquipmentName,
  getSubEquipmentInfos,
  isLegacyItem,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import { useEquipmentSlideover } from "../../summary/slideovers/inventory/useEquipmentSlideover";

interface Props {
  readonly character: Character;
  readonly item?: CharacterEquipmentItem;
  readonly text: CharacterSheetText["inventory"];
  readonly lang: string;
}

export default function AttunedItem({ character, item, text, lang }: Props) {
  const openSlideover = useEquipmentSlideover(
    character,
    item,
    lang,
    text.equipmentCard,
  );

  return (
    <div
      className={`h-11.25 relative mt-1.5 flex w-56 items-center leading-none ${
        item ? "cursor-pointer" : "cursor-default"
      }`}
      onClick={openSlideover}
      onKeyDown={(e) => handleKeyboardEvent(e, openSlideover)}
      role="button"
      tabIndex={0}
    >
      <div className="absolute inset-0 overflow-hidden">
        <AttunementFrame color={item ? "#C53131" : "#d8d8d8"} />
      </div>
      <div
        className="bg-position-[50%] ml-0.5 size-10 rounded-full bg-transparent bg-cover bg-no-repeat"
        style={{
          backgroundImage: item?.equipment.image
            ? `url(${item.equipment.image})`
            : "none",
        }}
      ></div>
      <div className="min-w-0 flex-1 pl-2">
        {item ? (
          <>
            <div className="truncate pb-0.5 pr-1">
              <span className={getRarityClassName(item.equipment.rarity)}>
                {getEquipmentName(item.equipment, lang, text.equipmentNames)}
              </span>
            </div>
            <div className="font-roboto-condensed text-[10px] text-[#75838b]">
              <span>
                {isLegacyItem(item.equipment) ? `${text.legacy} • ` : ""}
                {getSubEquipmentInfos(item.equipment, lang, text).join(" • ")}
              </span>
            </div>
          </>
        ) : (
          <span className="text-xs">{text.chooseItem}</span>
        )}
      </div>
    </div>
  );
}
