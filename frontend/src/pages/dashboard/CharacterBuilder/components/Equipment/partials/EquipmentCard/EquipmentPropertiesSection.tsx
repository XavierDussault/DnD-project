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
    <div className="mt-2.5 border-t border-t-[#eaeaea] pt-2.5" role="list">
      <div className="my-1.5 flex" role="listitem">
        <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
          {text.proficient}:
        </p>
        <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
          {isProficientWith(equipment, character) ? text.yes : text.no}
        </p>
      </div>
      {equipment.equipmentType === EquipmentType.ARMOR && (
        <div className="my-1.5 flex " role="listitem">
          <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
            {text.armorClass}:
          </p>
          <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
            <span className="inline-flex items-center align-top text-[#12181c]">
              {(equipment as Armor).armorCategory.armorType ===
              ArmorType.SHIELDS ? (
                <>
                  <span
                    className="mr-px text-xs text-[#75838b]"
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
        <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
          {text.weight}:
        </p>
        <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
          <span className="text-[#12181c]">
            {equipment.weight ? (
              <>
                <span>{equipment.weight}</span>
                <span className="ml-0.75 text-[10px] text-[#75838b]">lbs</span>
              </>
            ) : (
              <span>--</span>
            )}
          </span>
        </p>
      </div>
      <div className="my-1.5 flex" role="listitem">
        <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
          {text.cost}:
        </p>
        <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
          {equipment.cost
            ? `${equipment.cost.value} ${
                text.currencies[equipment.cost.currency]
              }`
            : "--"}
        </p>
      </div>
      <div className="my-1.5 flex" role="listitem">
        <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
          {text.source}:
        </p>
        <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
          <p className="m-0 inline-block">
            <span className="inline-block italic">{equipment.source}</span>
          </p>
        </p>
      </div>
    </div>
  );
}
