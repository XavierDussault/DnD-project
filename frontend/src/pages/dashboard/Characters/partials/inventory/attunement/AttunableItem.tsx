import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import ChargeCheckbox from "@/pages/dashboard/CharacterBuilder/components/ChargeCheckbox";
import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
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
  readonly item: CharacterEquipmentItem;
  readonly canAttune: boolean;
  readonly onAttunedChange: (isAttuned: boolean) => void;
  readonly text: CharacterSheetText["inventory"];
  readonly lang: string;
}

export default function AttunableItem({
  character,
  item,
  canAttune,
  onAttunedChange,
  text,
  lang,
}: Props) {
  const openSlideover = useEquipmentSlideover(
    character,
    item,
    lang,
    text.equipmentCard,
  );

  return (
    <div className="not-first:mt-2 not-first:pt-2 not-first:border-t inline-flex border-dotted border-[#eaeaea] leading-none">
      <div className="mr-1.25 flex size-6 items-center">
        {canAttune ? (
          <ChargeCheckbox
            onChange={() => onAttunedChange(!item.item.isAttuned)}
            checked={item.item.isAttuned}
          />
        ) : (
          <span className="m-auto">--</span>
        )}
      </div>
      <div
        className="cursor-pointer"
        onClick={openSlideover}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, openSlideover)}
      >
        <div>
          <span className={getRarityClassName(item.equipment.rarity)}>
            {getEquipmentName(item.equipment, lang, text.equipmentNames)}
            {item.item.isAttuned && (
              <AttunementIcon className="ml-0.75 inline-block size-3" />
            )}
          </span>
        </div>
        <div className="font-roboto-condensed text-[10px] text-[#75838b]">
          <span>
            {isLegacyItem(item.equipment) ? `${text.legacy} • ` : ""}
            {getSubEquipmentInfos(item.equipment, lang, text).join(" • ")}
          </span>
        </div>
      </div>
    </div>
  );
}
