import DamageTypeText from "@/locales/interfaces/Character/DamageTypeText";
import clsx from "clsx";
import { DamageType } from "~dtos/enums/damage-type";
import DamageTypeIcon from "../DamageTypeIcon";

export interface DamageEntry {
  label: string;
  damageType?: DamageType;
}

interface Props {
  readonly damage: DamageEntry;
  readonly text: DamageTypeText;
  readonly className?: string;
  readonly textClassName?: string;
  readonly iconClassName?: string;
}

export default function DamageButton({
  damage,
  text,
  className,
  textClassName,
  iconClassName,
}: Props) {
  const effectiveDamageType = damage.damageType ?? DamageType.NONE;

  return (
    <button
      type="button"
      className={clsx(
        "max-w-19 p-0.75 m-auto box-border inline-flex min-h-9 w-full cursor-pointer select-none items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent text-[#394b59]",
        className,
      )}
    >
      <span className={clsx(textClassName)}>{damage.label}</span>
      <DamageTypeIcon
        damageType={effectiveDamageType}
        text={text}
        className={clsx(
          `ml-0.75 inline-block ${
            effectiveDamageType === DamageType.NONE && "hidden!"
          }`,
          iconClassName,
        )}
      />
    </button>
  );
}
