import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { ReactNode } from "react";
import { Ability } from "~dtos/enums/ability";
import BonusDisplay from "../../summary/BonusDisplay";
import DamageButton, { DamageEntry } from "../../summary/DamageButton";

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
        <BonusDisplay bonus={bonus} text={text.abilityNames} />
      </div>
      <div className="w-20">
        <div className="flex flex-col justify-center">
          {damage && (
            <DamageButton
              damage={damage.primary}
              text={text.damageTypes}
              className={`${
                damage.secondary ? "not-last:h-5.5! not-last:mb-0.75" : ""
              }`}
              iconClassName="size-4"
            />
          )}
          {damage?.secondary && (
            <DamageButton
              damage={damage.secondary}
              text={text.damageTypes}
              className={`${
                damage.secondary && "not-last:h-5.5! not-last:mb-0.75"
              }`}
              textClassName="flex text-xs text-[#75838b]"
            />
          )}
        </div>
      </div>
      {!isSmallSize && (
        <div className="flex-1 font-roboto-condensed text-xs text-[#75838b]">
          {notes}
        </div>
      )}
    </div>
  );
}
