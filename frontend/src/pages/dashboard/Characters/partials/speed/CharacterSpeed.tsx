import SquareFrame from "@/assets/frame/SquareFrame.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useTranslation } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import useCharacterSpeed from "../../hooks/useCharacterSpeed";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import SpeedSlideoverContent from "./SpeedSlideoverContent";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["speeds"];
}

export default function CharacterSpeed({
  character,
  characterSheet,
  text,
}: Props) {
  const characterSpeeds = useCharacterSpeed(character, characterSheet);

  const characterSheetSpeeds = characterSheet.speeds;
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const openSpeedDetails = useSlideoverManager(
    {
      title: text.speed,
      content: (
        <SpeedSlideoverContent
          text={text}
          characterSpeeds={characterSpeeds}
          characterSheet={characterSheet}
        />
      ),
      deps: [characterSpeeds, text],
    },
    "speed",
  );

  return (
    <div
      className="md:mr-3.75 m-0 lg:m-0"
      onClick={openSpeedDetails}
      role="button"
      aria-label={text.speed}
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openSpeedDetails)}
    >
      <section className="md:h-22.25 md:w-23.5 lg:mx-1.25 relative mr-2.5 cursor-pointer text-center">
        <div className="hidden md:absolute md:inset-0 md:block md:overflow-hidden">
          <SquareFrame />
        </div>
        <div className="md:pt-2.75 font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b] md:relative md:pb-px">
          {lang === "en"
            ? text.speedTypes[characterSheetSpeeds.display]
            : text.speed}
        </div>
        <div className="leading-6.75 text-[26px] font-medium text-white md:leading-[1.4] md:text-[#242528]">
          <span className="relative items-center align-top">
            <span>
              {characterSheetSpeeds[characterSheetSpeeds.display].speed ??
                characterSpeeds.effective[characterSheetSpeeds.display]}
            </span>
            <span className="ml-0.75 absolute bottom-0.5 text-base text-[#75838b] md:text-[color-mix(in_srgb,#12181c_60%,transparent)]">
              {text.feet}
            </span>
          </span>
        </div>
        <div className="font-roboto-condensed text-[11px] font-bold uppercase text-white md:relative md:inset-0 md:mt-1.5 md:text-[13px] md:text-[#242528] lg:m-0">
          {lang === "en"
            ? text.speed
            : text.speedTypes[characterSheetSpeeds.display]}
        </div>
      </section>
    </div>
  );
}
