import Attunement from "@/assets/icons/attunement.png";
import useScreenSize from "@/hooks/useScreenSize";
import { clsx } from "clsx";
import Equipment, { Armor, Weapon } from "~dtos/constants/equipment/equipment";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { formatArmor } from "../../../ClassName/utils/classUtils";
import TogglableLayout, {
  TogglableLayoutProps,
} from "../../../TogglableLayout";
import { EquipmentSectionIds } from "../../index";
import { getEquipmentName, isLegacyItem } from "../../utils/equipmentUtils";
import { EquipmentCardProps } from "./EquipmentCard";

interface Props extends EquipmentCardProps, TogglableLayoutProps {
  readonly onAddClicked: () => void;
  readonly onEquipClicked: () => void;
  readonly onUnequipClicked: () => void;
}

export default function EquipmentHeader({
  item,
  text,
  lang,
  isOpen,
  onOpen,
  onAddClicked,
  onEquipClicked,
  onUnequipClicked,
  sectionId,
}: Props) {
  const HEADER_TEXT = text.header;

  const { isXSmallSize } = useScreenSize();

  const getButtonText = (): string | null => {
    if (sectionId === EquipmentSectionIds.ADD_ITEMS) {
      return HEADER_TEXT.add;
    }

    const { isEquipped } = item.item;

    const useTypes = new Set([
      EquipmentType.AMMUNITION,
      EquipmentType.ROD,
      EquipmentType.STAFF,
      EquipmentType.WAND,
      EquipmentType.WONDROUS_ITEM,
      EquipmentType.RING,
      EquipmentType.MOUNT,
      EquipmentType.VEHICLE_AIR,
      EquipmentType.VEHICLE_LAND,
      EquipmentType.VEHICLE_WATER,
    ]);

    const resolveText = (
      type: EquipmentType,
      equipped: boolean,
    ): string | null => {
      if (type === EquipmentType.ARMOR) {
        return equipped ? HEADER_TEXT.wearing : HEADER_TEXT.wear;
      }
      if (type === EquipmentType.WEAPON) {
        return equipped ? HEADER_TEXT.wielding : HEADER_TEXT.wield;
      }
      if (useTypes.has(type)) {
        return equipped ? HEADER_TEXT.inUse : HEADER_TEXT.use;
      }
      return null;
    };

    if (
      sectionId === EquipmentSectionIds.CURRENT_INVENTORY &&
      item.equipment.canStack
    ) {
      return resolveText(item.equipment.equipmentType, true);
    } else if (
      sectionId === EquipmentSectionIds.CURRENT_INVENTORY &&
      !item.equipment.canStack
    ) {
      return resolveText(item.equipment.equipmentType, isEquipped);
    }

    return null;
  };

  const getSubEquipmentInfos = (equipment: Equipment): string[] => {
    const baseType = HEADER_TEXT.equipmentTypes[equipment.equipmentType];
    const gearTypes = new Set<EquipmentType>([
      EquipmentType.AMMUNITION,
      EquipmentType.GEMSTONE,
      EquipmentType.MOUNT,
      EquipmentType.POISON,
      EquipmentType.ARCANE_FOCUS,
      EquipmentType.DRUIDIC_FOCUS,
      EquipmentType.HOLY_SYMBOL,
      EquipmentType.TOOL,
      EquipmentType.VEHICLE_WATER,
      EquipmentType.VEHICLE_LAND,
      EquipmentType.VEHICLE_AIR,
    ]);

    if (equipment.equipmentType === EquipmentType.ARMOR) {
      return [
        HEADER_TEXT.armorCategories[(equipment as Armor).armorCategory.name],
        formatArmor(HEADER_TEXT.armorTypes, lang, [
          (equipment as Armor).armorCategory.armorType,
        ]),
      ];
    }

    if (equipment.equipmentType === EquipmentType.WEAPON) {
      return [
        baseType,
        HEADER_TEXT.weaponGroups[(equipment as Weapon).weaponGroup.name],
      ];
    }

    if (gearTypes.has(equipment.equipmentType)) {
      return [HEADER_TEXT.gear, baseType];
    }

    return [baseType];
  };

  const renderAddButton = (buttonText: string | null) => (
    <button
      className={`min-w-10.75 bg-[#96bf6b] border-[#96bf6b] text-white text-[8px] min-[22px] p-1.25 border rounded-[3px] inline-block uppercase transition-all duration-50 hover:bg-[#96bf6b] hover:text-white hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:hover:shadow-none disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa]`}
      onClick={(e) => {
        e.stopPropagation();
        onAddClicked();
      }}
    >
      {buttonText ?? HEADER_TEXT.add}
    </button>
  );

  const renderToggleEquipButton = (buttonText: string | null) => (
    <button
      className={`min-w-10.75  border-[#96bf6b] text-[8px] min-h-5.5 p-1.25 border rounded-[3px] inline-block uppercase transition-all duration-50 hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:hover:shadow-none disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa]
        ${
          item.item.isEquipped
            ? "bg-[#96bf6b] text-white hover:bg-[#96bf6b] hover:text-white"
            : "bg-white text-[#96bf6b] hover:bg-white hover:text-[#96bf6b]"
        }`}
      onClick={(e) => {
        e.stopPropagation();
        item.item.isEquipped ? onUnequipClicked() : onEquipClicked();
      }}
    >
      {buttonText}
    </button>
  );

  const renderEquipmentEndHeaderElement = () => {
    const buttonText = getButtonText();

    if (!buttonText) {
      return (
        <div className="items-center flex">
          <span className="block text-[10px] leading-none max-w-15.5 pr-1.25 text-right uppercase ">
            {HEADER_TEXT.quantity}
          </span>
          <span className="text-[20px]">{item.item.quantity}</span>
        </div>
      );
    }

    if (sectionId !== EquipmentSectionIds.ADD_ITEMS) {
      return renderToggleEquipButton(buttonText);
    }

    return sectionId === EquipmentSectionIds.ADD_ITEMS
      ? renderAddButton(buttonText)
      : renderToggleEquipButton(buttonText);
  };

  return (
    <TogglableLayout onOpen={onOpen} isOpen={isOpen}>
      {isXSmallSize ? null : (
        <img
          className="block h-auto mr-2"
          src={item.equipment.image}
          alt={`Icon for ${item.equipment.equipmentType}`}
          width="32"
        />
      )}

      <div className="items-center flex gap-2 w-full leading-normal">
        <div>
          <span
            className={clsx([
              "text-[13px] leading-none xs:leading-tight xs:text-[15px] font-medium align-middle",
              item.equipment.rarity === Rarity.LEGENDARY && "text-[#fea227]",
              item.equipment.rarity === Rarity.VERY_RARE && "text-[#9810e0]",
              item.equipment.rarity === Rarity.RARE && "text-[#4990e2]",
              item.equipment.rarity === Rarity.UNCOMMON && "text-[#1fc219]",
              item.equipment.rarity === Rarity.COMMON && "text-[#12181c]",
            ])}
          >
            {getEquipmentName(item.equipment, lang, HEADER_TEXT.names)}
            {item.equipment.requireAttunement.needsAttunement && (
              <div className="ml-1 inline-flex">
                <img
                  src={Attunement}
                  className="size-4 ml-1 relative top-1"
                  alt="Attunement"
                />
                <div className="inline-flex"></div>
              </div>
            )}
          </span>
          {isLegacyItem(item.equipment) && (
            <span className="ml-1 items-center bg-[#dcdfe1] text-[#12181c] rounded-xs inline-flex flex-row text-xs py-0 px-2 leading-none xs:leading-tight relative">
              {HEADER_TEXT.legacy}
            </span>
          )}

          <div className="inline-block"></div>
          <div className="text-[#75838b] hidden flex-wrap text-xs font-normal leading-4 overflow-hidden text-ellipsis sm:flex">
            <div> {getSubEquipmentInfos(item.equipment).join(" • ")}</div>
          </div>
        </div>
        <div className="ml-auto">
          <div className="text-xs">{renderEquipmentEndHeaderElement()}</div>
        </div>
      </div>
    </TogglableLayout>
  );
}
