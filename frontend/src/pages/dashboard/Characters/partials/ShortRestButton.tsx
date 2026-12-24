import ShortRestIcon from "@/assets/icons/ShortRest.svg?react";

export default function ShortRestButton() {
  return (
    <div>
      <div
        className="rounded-xs px-1.25 sm:px-3.25 flex cursor-pointer items-center justify-center text-nowrap border border-theme-1 py-0.5 text-center font-roboto-condensed text-[10px] font-bold uppercase sm:rounded-sm sm:py-1 sm:text-[13px]"
        role="button"
        tabIndex={0}
      >
        <div className="inline-block size-3 align-middle sm:size-4">
          <ShortRestIcon />
        </div>
        <span className="ml-1.5">Short Rest</span>
      </div>
    </div>
  );
}
