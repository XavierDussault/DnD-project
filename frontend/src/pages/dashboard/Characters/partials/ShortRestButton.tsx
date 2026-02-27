import ShortRestIcon from "@/assets/icons/ShortRest.svg?react";

export default function ShortRestButton() {
  return (
    <div className="ml-auto lg:m-0">
      <div
        className="pt-1.25 px-3.25 mr-5 flex cursor-pointer items-center text-nowrap rounded-[3px] border border-[#c53131] py-1 font-roboto-condensed font-bold uppercase"
        role="button"
        tabIndex={0}
      >
        <div className="inline-block size-4 align-middle">
          <ShortRestIcon />
        </div>
        <span className="ml-1.5">Short Rest</span>
      </div>
    </div>
  );
}
