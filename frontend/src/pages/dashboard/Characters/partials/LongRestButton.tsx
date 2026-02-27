import LongRestIcon from "@/assets/icons/LongRest.svg?react";

export default function LongRestButton() {
  return (
    <div className="ml-auto lg:m-0">
      <div
        className="pt-1.25 px-3.25 mr-5 flex cursor-pointer items-center text-nowrap rounded-[3px] border border-[#c53131] py-1 font-roboto-condensed font-bold uppercase"
        role="button"
        tabIndex={0}
      >
        <div className="inline-block size-4 align-middle">
          <LongRestIcon />
        </div>
        <span className="ml-1.5">Long Rest</span>
      </div>
    </div>
  );
}
