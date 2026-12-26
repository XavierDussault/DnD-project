import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import ChargeCheckbox from "@/pages/dashboard/CharacterBuilder/components/ChargeCheckbox";
import {
  canEquipItem,
  CharacterEquipmentItem,
  getEquipmentName,
  getSubEquipmentInfos,
  isLegacyItem,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { convertToGoldPieces } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/moneyUtils";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Armor, Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import ArmorNotes from "../../summary/ArmorNotes";
import WeaponNotes from "../../summary/WeaponNotes";
import { useEquipmentSlideover } from "../../summary/slideovers/inventory/useEquipmentSlideover";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly item: CharacterEquipmentItem;
  readonly onEquippedChange: (isEquipped: boolean) => void;
  readonly text: CharacterInventoryText;
  readonly lang: string;
}

export default function InventoryItem({
  character,
  equippedItems,
  item,
  onEquippedChange,
  lang,
  text,
}: Props) {
  const costInGold = convertToGoldPieces(item.equipment.cost);

  const openSlideover = useEquipmentSlideover(
    character,
    item,
    lang,
    text.equipmentCard,
  );

  return (
    <div
      className="ct-inventory-item "
      role="button"
      onClick={openSlideover}
      tabIndex={0}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, openSlideover);
      }}
    >
      <div className="flex cursor-pointer items-center py-2 leading-none">
        <div className="w-10 text-center">
          <div>
            {canEquipItem(item) ? (
              <ChargeCheckbox
                onChange={() => onEquippedChange(!item.item.isEquipped)}
                checked={item.item.isEquipped}
              />
            ) : (
              <div className="flex size-6 items-center justify-center text-[#75838b]"></div>
            )}
          </div>
        </div>
        <div className="w-50 text-center">
          <div>
            {item.equipment && (
              <span className={getRarityClassName(item.equipment.rarity)}>
                {getEquipmentName(item.equipment, lang, text.equipmentNames)}
              </span>
            )}
          </div>
          <div className="font-roboto-condensed text-[10px] text-[#75838b]">
            <span>
              {isLegacyItem(item.equipment) ? `${text.legacy} • ` : ""}
              {getSubEquipmentInfos(item.equipment, lang, text).join(" • ")}
            </span>
          </div>
        </div>
        <div className="w-12.5 overflow-hidden text-ellipsis text-center">
          <span className="text-[#12181c]">
            {item.equipment.weight !== 0 ? (
              <>
                <span>{item.equipment.weight}</span>
                <span className="ml-0.75 text-[10px] text-[color-mix(in_srgb,#12181c,transparent_60%)]">
                  lbs.
                </span>
              </>
            ) : (
              <span>--</span>
            )}
          </span>
        </div>
        <div className="w-8.75 overflow-hidden text-ellipsis text-center">
          {" "}
          {item.item.quantity !== 0 ? item.item.quantity : <span>--</span>}
        </div>
        <div className="w-12.5 overflow-hidden text-ellipsis text-center">
          {costInGold !== 0 ? costInGold : <span>--</span>}
        </div>
        <div className="flex-1 font-roboto-condensed text-xs text-[#75838b]">
          {item.equipment.equipmentType === EquipmentType.WEAPON && (
            <WeaponNotes
              weapon={item.equipment as Weapon}
              character={character}
              equippedItems={equippedItems}
              text={text}
              lang={lang}
            />
          )}
          {item.equipment.equipmentType === EquipmentType.ARMOR && (
            <ArmorNotes
              armor={item.equipment as Armor}
              character={character}
              equippedItems={equippedItems}
              chargesText={text.charges}
              lang={lang}
              equippedItem={item.item}
            />
          )}
        </div>
      </div>
    </div>
  );
}
