import InitiativeFrame from "@/assets/frame/InitiativeFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";

interface Props {
  readonly dexterityModifier: number;
}

export default function CharacterInitiative({ dexterityModifier }: Props) {
  const { isSmallSize } = useScreenSize();

  const renderInitiativeButton = () => {
    return (
      <button
        aria-haspopup="menu"
        className="md:h-8.5 box-border inline-flex cursor-pointer items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent px-1.5 py-px text-white md:relative md:w-12 md:text-[#394b59]"
      >
        <span className="relative inline-flex items-center align-top md:text-[color-mix(in_srgb,#12181c_60%,transparent)]">
          <span className="mr-px text-[1.25rem] text-[#75838b]">
            {dexterityModifier >= 0 ? "+" : "-"}
          </span>
          <span>{Math.abs(dexterityModifier)}</span>
        </span>
      </button>
    );
  };

  return isSmallSize ? (
    <section className="relative m-2.5 cursor-pointer text-center">
      <div className="leading-6.75 text-[26px] font-medium">
        {renderInitiativeButton()}
      </div>
      <div className="font-roboto-condensed text-[11px] font-bold uppercase">
        Initiative
      </div>
    </section>
  ) : (
    <div className="md:mr-3.75 lg:w-21.25 pt-2 lg:m-0">
      <section className="w-17.5 relative mx-auto my-0 cursor-pointer">
        <div className="mb-0.75 text-shadow-[0.0625rem_0.0625rem_0_#ecedee,-0.0625rem_-0.0625rem_0_#ecedee,-0.0625rem_0.0625rem_0_#ecedee,0.0625rem_-0.0625rem_0_#ecedee] text-center font-roboto-condensed text-[13px] font-bold uppercase text-black">
          Initiative
        </div>
        <div className="h-11.25 w-17.5 relative flex items-center justify-center text-center text-[1.625rem] uppercase tracking-[-1px]">
          <div className="absolute inset-0 overflow-hidden">
            <InitiativeFrame />
          </div>
          {renderInitiativeButton()}
        </div>
      </section>
    </div>
  );
}
