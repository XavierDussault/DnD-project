import SquareFrame from "@/assets/frame/SquareFrame.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useCharacterSheetSlideover } from "../slideover/useCharacterSheetSlideover";
import ProficiencyBonusSlideoverContent from "./ProficiencyBonusSlideoverContent";

interface Props {
  readonly bonus: number;
  readonly text: CharacterSheetText["proficiencyBonus"];
}

export default function CharacterProficiencyBonus({ bonus, text }: Props) {
  const { openSlider } = useCharacterSheetSlideover();

  const openProficiencyDetails = () => {
    openSlider({
      title: text.slideover.title,
      content: <ProficiencyBonusSlideoverContent text={text} />,
    });
  };

  return (
    <div
      className="p-0 lg:p-0"
      onClick={openProficiencyDetails}
      role="button"
      tabIndex={0}
      onKeyDown={openProficiencyDetails}
    >
      <section className="md:h-22.25 md:w-23.5 lg:h-18.25 lg:w-19.25 mx-1.25 relative cursor-pointer text-center">
        <div className="hidden md:absolute md:inset-0 md:block md:overflow-hidden">
          <SquareFrame />
        </div>
        <div className="md:pt-2.25 font-roboto-condensed text-[11px] font-bold uppercase text-white md:relative md:pb-px md:text-xs md:text-black">
          {text.topLine}
        </div>
        <div className="leading-6.75 text-[26px] font-medium text-white md:mt-1.5 md:leading-[1.4] md:text-[#242528] lg:m-0 lg:text-[22px]">
          <span className="relative inline-flex items-center align-top text-white md:text-[#12181c]">
            <span
              className="mr-px font-[1.25rem] text-[#75838b] md:text-[color-mix(in_srgb,#12181c_60%,transparent)]"
              aria-label="plus"
            >
              +
            </span>
            <span>{bonus}</span>
          </span>
        </div>
        <div className="font-roboto-condensed text-[11px] font-bold uppercase text-white md:relative md:inset-0 md:text-[13px] md:text-[#242528] lg:m-0">
          {text.bottomLine}
        </div>
      </section>
    </div>
  );
}
