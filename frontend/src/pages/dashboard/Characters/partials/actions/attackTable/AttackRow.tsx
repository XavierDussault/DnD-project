import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { ReactNode } from "react";
import { Ability } from "~dtos/enums/ability";
import { DamageType } from "~dtos/enums/damage-type";
import DamageTypeIcon from "../../DamageTypeIcon";
import BonusDisplay from "./BonusDisplay";

export function DistanceValue({
  value,
  unit = "ft.",
}: {
  readonly value: number;
  readonly unit?: string;
}) {
  return (
    <span className="text-[#12181c]">
      <span>{value}</span>
      <span className="ml-0.75 text-[10px] text-[color-mix(in_srgb,#12181c_60%,transparent)]">
        {unit}
      </span>
    </span>
  );
}

export function MinMaxRangeValue({
  min,
  max,
}: {
  readonly min: number;
  readonly max: number;
}) {
  return (
    <>
      <span>{min}</span>
      <span className="ml-0.75 font-roboto-condensed text-[10px] text-[#75838b]">{`(${max})`}</span>
    </>
  );
}

export function EmptyRangeValue() {
  return <span className="text-sm font-bold text-black">--</span>;
}

interface DamageEntry {
  label: string;
  damageType?: DamageType;
}

interface AttackRowProps {
  readonly icon: ReactNode;
  readonly name: ReactNode;
  readonly subtitle?: ReactNode;
  readonly range: ReactNode;
  readonly rangeCaption?: string;
  readonly bonus?: { mode: "attack" | "dc"; value: number; ability?: Ability };
  readonly damage?: { primary: DamageEntry; secondary?: DamageEntry };
  readonly notes: ReactNode;
  readonly text: CharacterSheetText["actions"];
  readonly onClick?: () => void;
}

export default function AttackRow({
  icon,
  name,
  subtitle,
  range,
  rangeCaption,
  bonus,
  damage,
  notes,
  text,
  onClick,
}: AttackRowProps) {
  const { isSmallSize } = useScreenSize();

  return (
    <div
      className="not-first:mt-2 not-first:pt-2 not-first:border-t not-first:border-[#eaeaea] flex cursor-pointer items-center border-dotted text-center leading-none"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, onClick)}
    >
      <div className="w-6.75 cursor-pointer">{icon}</div>
      <div className="w-35 cursor-pointer">
        <div className="font-roboto-condensed text-sm">{name}</div>
        {subtitle && (
          <div className="flex flex-wrap justify-center font-roboto-condensed text-[10px] text-[#75838b]">
            {subtitle}
          </div>
        )}
      </div>
      <div className="w-13.75 cursor-pointer">
        <div className="flex items-center justify-center text-sm font-bold">
          {range}
        </div>
        {rangeCaption && (
          <div className="flex flex-wrap justify-center font-roboto-condensed text-[10px] text-[#75838b]">
            {rangeCaption}
          </div>
        )}
      </div>
      <div className="w-13.75">
        <div className="text-base">
          <BonusDisplay bonus={bonus} text={text} />
        </div>
      </div>
      <div className="w-20">
        <div className="flex flex-col justify-center">
          {damage && (
            <button
              type="button"
              className={clsx(
                "max-w-19 p-0.75 box-border inline-flex min-h-9 cursor-pointer select-none items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent text-[#394b59]",
                damage.secondary && "not-last:h-5.5! not-last:mb-0.75",
              )}
            >
              <span>{damage.primary.label}</span>
              {damage.primary.damageType && (
                <DamageTypeIcon
                  damageType={damage.primary.damageType}
                  text={text.damageTypes}
                  className={`ml-0.75 inline-block size-4 ${
                    damage.primary.damageType === DamageType.NONE && "hidden!"
                  }  `}
                />
              )}
            </button>
          )}
          {damage?.secondary && (
            <button
              type="button"
              className="max-w-19 p-0.75 h-5.5 box-border inline-flex min-h-9 cursor-pointer select-none items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent text-[#394b59]"
            >
              <span className="flex text-xs text-[#75838b]">
                {damage.secondary.label}
              </span>
            </button>
          )}
        </div>
      </div>
      {!isSmallSize && (
        <div className="flex-1 font-roboto-condensed text-xs text-[#75838b]">
          <div>
            <div>{notes}</div>
          </div>
        </div>
      )}
    </div>
  );
}
