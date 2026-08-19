import clsx from "clsx";
import { useState } from "react";

interface Props {
  readonly chargesAmount: number;
  readonly chargeUsed: number;
  readonly onChargeUpdated: (chargeUsed: number) => void;
  readonly text: {
    readonly confirm: string;
    readonly clear: string;
  };
}

export default function ChargesInputCounter({
  chargesAmount,
  chargeUsed,
  onChargeUpdated,
  text,
}: Props) {
  const [useDiff, setUseDiff] = useState(0);

  return (
    <div className="relative inline-flex items-center">
      <div className="flex items-center">
        <div className="text-black">
          <button
            type="button"
            className={clsx([
              "duration-50 ddbc-button min-h-5.5 inline-block cursor-pointer rounded-[3px] border border-transparent bg-theme-1 p-1 font-roboto text-[8px] uppercase text-white transition-all",
              "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
              "before:bg-size-[auto_12px] before:bg-position-[-13px_0] before:block before:size-3 before:bg-plus-minus-white before:bg-no-repeat",
            ])}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setUseDiff(useDiff - 1);
            }}
            disabled={chargesAmount - chargeUsed + useDiff <= 0}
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
          {chargesAmount - chargeUsed + useDiff}
        </div>
        <div>
          <button
            type="button"
            className={clsx([
              "duration-50 ddbc-button min-h-5.5 inline-block cursor-pointer rounded-[3px] border border-transparent bg-theme-1 p-1 font-roboto text-[8px] uppercase text-white transition-all",
              "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
              "before:bg-size-[auto_12px] before:bg-position-[0_0] before:block before:size-3 before:bg-plus-minus-white before:bg-no-repeat",
            ])}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setUseDiff(useDiff + 1);
            }}
            disabled={chargesAmount - chargeUsed + useDiff >= chargesAmount}
          >
            <span></span>
          </button>
        </div>
      </div>
      {useDiff !== 0 && (
        <div className="relative ml-2.5 flex items-center">
          <div>
            <span className="inline-flex items-center align-top text-[#12181c]">
              <span className="mr-px text-xs text-[#75838b]" aria-label="plus">
                {useDiff > 0 ? "+" : "-"}
              </span>
              <span>{Math.abs(useDiff)}</span>
            </span>
          </div>
          <div className="ml-2.5">
            <button
              type="button"
              className="min-h-5.5 p-1.25 duration-50 inline-block cursor-pointer rounded-[3px] border border-transparent bg-theme-1 font-roboto text-[8px] uppercase text-white transition-all hover:bg-[#9c2727] hover:shadow-[inset_0_0_10px_2px_#731d1d] focus:shadow-[0_0_0.3125rem_rgba(0,0,0,0.2)]"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onChargeUpdated(chargeUsed - useDiff);
                setUseDiff(0);
              }}
            >
              <span>{text.confirm}</span>
            </button>
            <button
              type="button"
              className="duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-[3px] border border-theme-1 font-roboto text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]"
              onClick={() => setUseDiff(0)}
            >
              <span>{text.clear}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
