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
        <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
          {text.attackType}:
        </p>
        <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
          {text.weaponType[weapon.weaponGroup.type]}
        </p>
      </div>
      {weapon.reach && (
        <div className="my-1.5 flex" role="listitem">
          <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
            {text.reach}:
          </p>
          <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
            <span className="text-[#12181c]">
              <span>{weapon.reach}</span>
              <span className="ml-0.75 text-[10px] text-[#75838b]">ft.</span>
            </span>
          </p>
        </div>
      )}
      {weapon.range && (
        <div className="my-1.5 flex" role="listitem">
          <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
            {text.range}:
          </p>
          <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
            <span className="text-[#12181c]">
              <span>{weapon.range.min}</span>
              <span className="ml-0.75 text-[10px] text-[#75838b]">ft.</span>
            </span>
            {" / "}
            <span className="text-[#12181c]">
              <span>{weapon.range.max}</span>
              <span className="ml-0.75 text-[10px] text-[#75838b]">ft.</span>
            </span>
          </p>
        </div>
      )}

      <div className="my-1.5 flex " role="listitem">
        <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
          {text.damage}:
        </p>
        <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
          {weapon.weaponGroup.damage.value.dieValue === 1
            ? weapon.weaponGroup.damage.value.amount
            : `${weapon.weaponGroup.damage.value.amount}d${weapon.weaponGroup.damage.value.dieValue}`}
        </p>
      </div>
      <div className="my-1.5 flex " role="listitem">
        <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
          {text.damageType}:
        </p>
        <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
          <span className=" ddbc-damage-type-icon ddbc-damage-type-icon--slashing">
            <Tippy content={text.damageTypes[weapon.weaponGroup.damage.type]}>
              <img
                src={DAMAGE_TYPE_ICONS[weapon.weaponGroup.damage.type]}
                className="ml-0.75 mr-0 inline-block size-4 align-bottom"
                alt={text.damageTypes[weapon.weaponGroup.damage.type]}
              />
            </Tippy>
            {text.damageTypes[weapon.weaponGroup.damage.type]}
          </span>
        </p>
      </div>
      <div className="my-1.5 flex " role="listitem">
        <p className="mr-1.25 text-[13px] font-bold leading-[1.3] text-[#12181c] opacity-90">
          {text.properties}:
        </p>
        <p className="m-0 text-[13px] leading-[1.3] text-[#12181c] opacity-90">
          {weapon.weaponGroup.properties
            .map((property) => text.weaponProperties[property])
            .join(", ")}
        </p>
      </div>
    </>
  );
}
