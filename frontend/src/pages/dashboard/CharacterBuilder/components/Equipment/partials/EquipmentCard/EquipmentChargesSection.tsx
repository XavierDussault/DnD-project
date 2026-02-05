import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import clsx from "clsx";
import { useState } from "react";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly text: EquipmentCardText["description"]["charges"];
}

export default function EquipmentChargesSection({ item, text }: Props) {
  const usesAmount = item.equipment.uses?.amount;
  const usesAmountNumber = typeof usesAmount === "number" ? usesAmount : 0;

  const [useDiff, setUseDiff] = useState(0);

  return (
    <div className="items-center border-t border-[#edeae8] flex mt-2.5 pt-2.5">
      <div className="font-roboto font-bold mr-1.25">{text.charges}</div>
      <div>
        {usesAmountNumber >= 10 ? (
          <div className="items-center inline-flex relative">
            <div className="items-center flex">
              <div className="text-black">
                <button
                  className={clsx([
                    "button-action-decrease p-1 bg-[#c53131] text-white cursor-pointer border rounded-[3px] inline-block font-roboto uppercase transition-all duration-50 ddbc-button border-transparent text-[8px] min-h-5.5",
                    "disabled:bg-[#eaeaea] disabled:text-[#777] opacity-100",
                    "before:bg-plus-minus-white before:bg-no-repeat before:block before:bg-size[auto_12px] before:size-3 before:bg-position-[-13px_0]",
                  ])}
                  onClick={() => setUseDiff(useDiff - 1)}
                  disabled={
                    usesAmountNumber - (item.chargeUsed ?? 0) + useDiff <= 0
                  }
                >
                  <span></span>
                </button>
              </div>
              <div
                className={clsx([
                  "font-bold leading-none my-0 mx-0.75 min-w-7 relative text-center",
                  useDiff > 0 && "text-[#40d250]",
                  useDiff < 0 && "text-[#d24040]",
                ])}
              >
                {usesAmountNumber - (item.chargeUsed ?? 0) + useDiff}
              </div>
              <div>
                <button
                  className={clsx([
                    "button-action-decrease p-1 bg-[#c53131] text-white cursor-pointer border rounded-[3px] inline-block font-roboto uppercase transition-all duration-50 ddbc-button border-transparent text-[8px] min-h-5.5",
                    "disabled:bg-[#eaeaea] disabled:text-[#777] opacity-100",
                    "before:bg-plus-minus-white before:bg-no-repeat before:block before:bg-size[auto_12px] before:size-3 before:bg-position-[0_0]",
                  ])}
                  onClick={() => setUseDiff(useDiff + 1)}
                  disabled={
                    usesAmountNumber - (item.chargeUsed ?? 0) + useDiff >=
                    usesAmountNumber
                  }
                >
                  <span></span>
                </button>
              </div>
            </div>
            {useDiff !== 0 && (
              <div className="items-center flex relative ml-2.5">
                <div>
                  <span className="text-[#12181c] items-center inline-flex align-top">
                    <span
                      className="text-[#75838b] text-xs mr-px"
                      aria-label="plus"
                    >
                      {useDiff > 0 ? "+" : "-"}
                    </span>
                    <span>{Math.abs(useDiff)}</span>
                  </span>
                </div>
                <div className="ml-2.5">
                  <button className="text-[8px] min-h-5.5 p-1.25 bg-[#c53131] focus:shadow-[0_0_0.3125rem_rgba(0,0,0,0.2)] text-white cursor-pointer border border-transparent rounded-[3px] font-roboto inline-block uppercase transition-all duration-50 hover:bg-[#9c2727] hover:shadow-[inset_0_0_10px_2px_#731d1d]">
                    <span className="ct-button__content">{text.confirm}</span>
                  </button>
                  <button className="text-[8px] border-[#c53131] rounded-[3px] font-roboto inline-block uppercase transition-all duration-50 min-h-5.5 p-1.25 ml-1.25 hover:bg-white hover:shadow-[0_0_2px_#e6e6e6] text-[#c53131] cursor-pointer ">
                    <span className="ct-button__content">{text.clear}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap">
            {Array.from({ length: usesAmountNumber }).map((_, index) => {
              const checked = index < usesAmountNumber - (item.chargeUsed ?? 0);
              return (
                <div
                  key={`${item.equipment.name}-charge-${index}`}
                  role="checkbox"
                  aria-checked={checked}
                  aria-label="use"
                  className={clsx([
                    "size-5 min-w-5 m-0.5 cursor-pointer bg-white border border-[#d8d8d8]",
                    checked &&
                      "before:block before:bg-[#c53131] before:mt-1 before:mx-auto before:mb-0 before:size-2.5",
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
