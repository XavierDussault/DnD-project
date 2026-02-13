import Tippy from "@/components/Base/Tippy";
import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { DAMAGE_TYPE_ICONS } from "../../utils/equipmentUtils";

interface Props {
  readonly weapon: Weapon;
  readonly text: EquipmentCardText["description"]["properties"];
}

export default function WeaponPropertiesSection({ weapon, text }: Props) {
  return (
    <>
      <div className="my-1.5 flex " role="listitem">
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
          {text.attackType}:
        </p>
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
          {text.weaponType[weapon.weaponGroup.type]}
        </p>
      </div>
      {weapon.reach && (
        <div className="my-1.5 flex" role="listitem">
          <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
            {text.reach}:
          </p>
          <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
            <span className="text-[#12181c]">
              <span>{weapon.reach}</span>
              <span className="text-[#75838b] text-[10px] ml-0.75">ft.</span>
            </span>
          </p>
        </div>
      )}
      {weapon.range && (
        <div className="my-1.5 flex" role="listitem">
          <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
            {text.range}:
          </p>
          <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
            <span className="text-[#12181c]">
              <span>{weapon.range.min}</span>
              <span className="text-[#75838b] text-[10px] ml-0.75">ft.</span>
            </span>
            {" / "}
            <span className="text-[#12181c]">
              <span>{weapon.range.max}</span>
              <span className="text-[#75838b] text-[10px] ml-0.75">ft.</span>
            </span>
          </p>
        </div>
      )}

      <div className="my-1.5 flex " role="listitem">
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
          {text.damage}:
        </p>
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
          {weapon.weaponGroup.damage.value.dieValue === 1
            ? weapon.weaponGroup.damage.value.amount
            : `${weapon.weaponGroup.damage.value.amount}d${weapon.weaponGroup.damage.value.dieValue}`}
        </p>
      </div>
      <div className="my-1.5 flex " role="listitem">
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
          {text.damageType}:
        </p>
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
          <span className=" ddbc-damage-type-icon ddbc-damage-type-icon--slashing">
            <Tippy content={text.damageTypes[weapon.weaponGroup.damage.type]}>
              <img
                src={DAMAGE_TYPE_ICONS[weapon.weaponGroup.damage.type]}
                className="align-bottom inline-block size-4 ml-0.75 mr-0"
                alt={text.damageTypes[weapon.weaponGroup.damage.type]}
              />
            </Tippy>
            {text.damageTypes[weapon.weaponGroup.damage.type]}
          </span>
        </p>
      </div>
      <div className="my-1.5 flex " role="listitem">
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 mr-1.25 font-bold">
          {text.properties}:
        </p>
        <p className="text-[#12181c] text-[13px] leading-[1.3] opacity-90 m-0">
          {weapon.weaponGroup.properties
            .map((property) => text.weaponProperties[property])
            .join(", ")}
        </p>
      </div>
    </>
  );
}
