import SquareFrame from "@/assets/frame/SquareFrame.svg?react";

interface Props {
  readonly speed: number;
}

export default function CharacterSpeed({ speed }: Props) {
  return (
    <div className="md:mr-3.75 m-0 lg:m-0">
      <section className="md:h-22.25 md:w-23.5 lg:mx-1.25 relative mr-2.5 cursor-pointer text-center">
        <div className="hidden md:absolute md:inset-0 md:block md:overflow-hidden">
          <SquareFrame />
        </div>
        <div className="md:pt-2.75 font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b] md:relative md:pb-px">
          Walking
        </div>
        <div className="leading-6.75 text-[26px] font-medium text-white md:leading-[1.4] md:text-[#242528]">
          <span className="relative items-center align-top">
            <span>{speed}</span>
            <span className="ml-0.75 absolute bottom-0.5 text-base text-[#75838b] md:text-[color-mix(in_srgb,#12181c_60%,transparent)]">
              ft.
            </span>
          </span>
        </div>
        <div className="font-roboto-condensed text-[11px] font-bold uppercase text-white md:relative md:inset-0 md:mt-1.5 md:text-[13px] md:text-[#242528] lg:m-0">
          Speed
        </div>
      </section>
    </div>
  );
}
