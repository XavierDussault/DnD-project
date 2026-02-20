import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { useMemo, useState } from "react";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly text: EquipmentCardText["description"]["charges"];
  readonly onChargeUpdated: (chargeUsed: number) => void;
}

export default function EquipmentChargesSection({
  item,
  text,
  onChargeUpdated,
}: Props) {
  const usesAmount = useMemo(() => item.equipment.uses?.amount, [item]);
  const usesAmountNumber = useMemo<number>(() => {
    return typeof usesAmount === "number" ? usesAmount : 0;
  }, [usesAmount]);

  const [useDiff, setUseDiff] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const { chargeUsed } = item.item;

  return (
    <div className="mt-2.5 flex items-center border-t border-[#edeae8] pt-2.5">
      <div className="mr-1.25 font-roboto font-bold">{text.charges}</div>
      <div>
        {usesAmountNumber >= 10 ? (
          <div className="relative inline-flex items-center">
            <div className="flex items-center">
              <div className="text-black">
                <button
                  className={clsx([
                    "duration-50 ddbc-button min-h-5.5 inline-block cursor-pointer rounded-[3px] border border-transparent bg-[#c53131] p-1 font-roboto text-[8px] uppercase text-white transition-all",
                    "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
                    "before:bg-size-[auto_12px] before:bg-position-[-13px_0] before:block before:size-3 before:bg-plus-minus-white before:bg-no-repeat",
                  ])}
                  onClick={() => setUseDiff(useDiff - 1)}
                  disabled={usesAmountNumber - (chargeUsed ?? 0) + useDiff <= 0}
                >
                  <span></span>
                </button>
              </div>
              <div
                className={clsx([
                  "mx-0.75 relative my-0 min-w-7 text-center font-bold leading-none",
                  useDiff > 0 && "text-[#40d250]",
                  useDiff < 0 && "text-[#d24040]",
                ])}
              >
                {usesAmountNumber - (chargeUsed ?? 0) + useDiff}
              </div>
              <div>
                <button
                  className={clsx([
                    "duration-50 ddbc-button min-h-5.5 inline-block cursor-pointer rounded-[3px] border border-transparent bg-[#c53131] p-1 font-roboto text-[8px] uppercase text-white transition-all",
                    "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
                    "before:bg-size-[auto_12px] before:bg-position-[0_0] before:block before:size-3 before:bg-plus-minus-white before:bg-no-repeat",
                  ])}
                  onClick={() => setUseDiff(useDiff + 1)}
                  disabled={
                    usesAmountNumber - (chargeUsed ?? 0) + useDiff >=
                    usesAmountNumber
                  }
                >
                  <span></span>
                </button>
              </div>
            </div>
            {useDiff !== 0 && (
              <div className="relative ml-2.5 flex items-center">
                <div>
                  <span className="inline-flex items-center align-top text-[#12181c]">
                    <span
                      className="mr-px text-xs text-[#75838b]"
                      aria-label="plus"
                    >
                      {useDiff > 0 ? "+" : "-"}
                    </span>
                    <span>{Math.abs(useDiff)}</span>
                  </span>
                </div>
                <div className="ml-2.5">
                  <button
                    className="min-h-5.5 p-1.25 duration-50 inline-block cursor-pointer rounded-[3px] border border-transparent bg-[#c53131] font-roboto text-[8px] uppercase text-white transition-all hover:bg-[#9c2727] hover:shadow-[inset_0_0_10px_2px_#731d1d] focus:shadow-[0_0_0.3125rem_rgba(0,0,0,0.2)]"
                    onClick={() => {
                      onChargeUpdated((chargeUsed ?? 0) - useDiff);
                      setUseDiff(0);
                    }}
                  >
                    <span>{text.confirm}</span>
                  </button>
                  <button
                    className="duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-[3px] border-[#c53131] font-roboto text-[8px] uppercase text-[#c53131] transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]"
                    onClick={() => setUseDiff(0)}
                  >
                    <span>{text.clear}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap">
            {Array.from({ length: usesAmountNumber }).map((_, index) => {
              const checked = index < (chargeUsed ?? 0);
              const lastCheckedIndex = (chargeUsed ?? 0) - 1;
              let inHoverRange = false;
              if (hoveredIndex !== null && lastCheckedIndex !== 0) {
                if (hoveredIndex > lastCheckedIndex) {
                  inHoverRange =
                    index > lastCheckedIndex && index <= hoveredIndex;
                } else {
                  inHoverRange =
                    index >= hoveredIndex && index <= lastCheckedIndex;
                }
              }

              return (
                <div
                  key={`${item.equipment.name}-charge-${index}`}
                  role="checkbox"
                  aria-checked={checked}
                  aria-label="use"
                  onClick={() =>
                    onChargeUpdated(
                      chargeUsed === index + 1 ? chargeUsed - 1 : index + 1,
                    )
                  }
                  tabIndex={0}
                  onKeyDown={(e) =>
                    handleKeyboardEvent(e, () =>
                      onChargeUpdated(
                        chargeUsed === index + 1 ? chargeUsed - 1 : index + 1,
                      ),
                    )
                  }
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={clsx([
                    "m-0.5 size-5 min-w-5 cursor-pointer border border-[#d8d8d8] bg-white",
                    inHoverRange &&
                      "before:mt-0.75 before:mx-auto before:mb-0 before:block before:size-3 before:bg-[#c5313167]",
                    checked &&
                      "before:mt-0.75 before:mx-auto before:mb-0 before:block before:size-3 before:bg-[#c53131]",
                  ])}
                ></div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
