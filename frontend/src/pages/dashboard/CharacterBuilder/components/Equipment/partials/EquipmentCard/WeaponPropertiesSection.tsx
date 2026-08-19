import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import useWeaponAttackModifier from "@/pages/dashboard/Characters/hooks/useWeaponAttackModifier";
import DamageTypeIcon from "@/pages/dashboard/Characters/partials/DamageTypeIcon";
import DetailRow from "@/pages/dashboard/Characters/partials/summary/slideovers/featuresAndTraits/DetailRow";
import {
  formatDamage,
  getVersatileDamage,
} from "@/pages/dashboard/Characters/utils/attackFormatUtils";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { WeaponProperty } from "~dtos/enums/equipment/weapon-classification";

interface Props {
  readonly weapon: Weapon;
  readonly text: EquipmentCardText["description"]["properties"];
  readonly character: Character;
}

function DistanceInFeet({ value }: { readonly value: number }) {
  return (
    <span className="text-[#12181c]">
      <span>{value}</span>
      <span className="ml-0.75 text-[10px] text-[#75838b]">ft.</span>
    </span>
  );
}

export default function WeaponPropertiesSection({
  weapon,
  text,
  character,
}: Props) {
  const abilityModifier = useWeaponAttackModifier(character, weapon);
  const isVersatile = weapon.properties.includes(WeaponProperty.VERSATILE);
  const versatileDamage = isVersatile
    ? getVersatileDamage(weapon.weaponGroup.damage)
    : undefined;

  return (
    <>
      <DetailRow label={text.attackType}>
        {text.weaponType[weapon.weaponGroup.type]}
      </DetailRow>

      {weapon.reach && (
        <DetailRow label={text.reach}>
          <DistanceInFeet value={weapon.reach} />
        </DetailRow>
      )}

      {weapon.range && (
        <DetailRow label={text.range}>
          <DistanceInFeet value={weapon.range.min} /> /{" "}
          <DistanceInFeet value={weapon.range.max} />
        </DetailRow>
      )}

      <DetailRow label={text.damage}>
        {formatDamage(weapon.weaponGroup.damage, abilityModifier)}
        {versatileDamage && (
          <span className="ml-1.25 text-[#75838b]">
            ({formatDamage(versatileDamage, abilityModifier)})
          </span>
        )}
      </DetailRow>

      <DetailRow label={text.damageType}>
        <span className="ddbc-damage-type-icon ddbc-damage-type-icon--slashing">
          <DamageTypeIcon
            damageType={weapon.weaponGroup.damage.type}
            text={text.damageTypes}
            className="ml-0.75 mr-0 inline-block size-4 align-bottom"
          />
          {text.damageTypes[weapon.weaponGroup.damage.type]}
        </span>
      </DetailRow>

      <DetailRow label={text.properties}>
        {weapon.weaponGroup.properties
          .map((property) => text.weaponProperties[property])
          .join(", ")}
      </DetailRow>
    </>
  );
}
