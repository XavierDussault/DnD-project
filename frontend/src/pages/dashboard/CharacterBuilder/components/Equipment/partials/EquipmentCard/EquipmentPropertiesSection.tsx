import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import Equipment, { Armor, Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { ArmorType } from "~dtos/enums/armor-type";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { isProficientWith } from "../../utils/equipmentUtils";
import WeaponPropertiesSection from "./WeaponPropertiesSection";

interface Props {
  readonly equipment: Equipment;
  readonly character?: Character;
  readonly text: EquipmentCardText["description"]["properties"];
}

export default function EquipmentPropertiesSection({
  equipment,
  character = undefined,
  text,
}: Props) {
  return (
    <div className="border-t border-t-[#eaeaea] pt-2.5 mt-2.5" role="list">
      <div className="my-1.5 flex" role="listitem">
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
          {text.proficient}:
        </p>
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
          {isProficientWith(equipment, character) ? text.yes : text.no}
        </p>
      </div>
      {equipment.equipmentType === EquipmentType.ARMOR && (
        <div className="my-1.5 flex " role="listitem">
          <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
            {text.armorClass}:
          </p>
          <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
            <span className="text-[#12181c] items-center inline-flex align-top">
              {(equipment as Armor).armorCategory.armorType ===
              ArmorType.SHIELDS ? (
                <>
                  <span
                    className="text-[#75838b] mr-px text-xs"
                    aria-label="plus"
                  >
                    +
                  </span>
                  <span>
                    {(equipment as Armor).armorCategory.armorClass +
                      (equipment.armorClassBonus ?? 0)}
                  </span>
                </>
              ) : (
                (equipment as Armor).armorCategory.armorClass +
                      (equipment.armorClassBonus ?? 0)
              )}
            </span>
          </p>
        </div>
      )}
      {equipment.equipmentType === EquipmentType.WEAPON && (
        <WeaponPropertiesSection weapon={equipment as Weapon} text={text} />
      )}
      <div className="my-1.5 flex" role="listitem">
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
          {text.weight}:
        </p>
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
          <span className="text-[#12181c]">
            {equipment.weight ? (
              <>
                <span>{equipment.weight}</span>
                <span className="text-[#75838b] text-[10px] ml-0.75">lbs</span>
              </>
            ) : (
              <span>--</span>
            )}
          </span>
        </p>
      </div>
      <div className="my-1.5 flex" role="listitem">
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
          {text.cost}:
        </p>
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
          {equipment.cost
            ? `${equipment.cost.value} ${
                text.currencies[equipment.cost.currency]
              }`
            : "--"}
        </p>
      </div>
      <div className="my-1.5 flex" role="listitem">
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
          {text.source}:
        </p>
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
          <p className="inline-block m-0">
            <span className="inline-block italic">{equipment.source}</span>
          </p>
        </p>
      </div>
    </div>
  );
}
