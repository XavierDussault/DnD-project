import DamageTypeText from "@/locales/interfaces/Character/DamageTypeText";
import { formatDamage } from "@/pages/dashboard/Characters/utils/attackFormatUtils";
import { Damage } from "~dtos/dto/damage";
import DamageTypeIcon from "../../../DamageTypeIcon";

interface Props {
  readonly label: string;
  readonly damage: Damage;
  readonly damageBonus?: number;
  readonly damageTypesText: DamageTypeText;
}

export default function DamageLine({
  label,
  damage,
  damageBonus,
  damageTypesText,
}: Props) {
  return (
    <>
      {`${label}: `}
      <span className="ml-0.75 inline-flex items-center">
        <span>{formatDamage(damage, damageBonus)}</span>
        <DamageTypeIcon
          damageType={damage.type}
          text={damageTypesText}
          className="ml-0.75 size-4"
        />
      </span>
    </>
  );
}
