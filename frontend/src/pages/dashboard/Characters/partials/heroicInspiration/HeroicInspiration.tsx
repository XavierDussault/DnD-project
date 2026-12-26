import HeroicInspirationFrame from "@/assets/frame/HeroicInspirationFrame.svg?react";
import HeroicInspirationIcon from "@/assets/icons/HeroicInspiration.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import HeroicInspirationSlideoverContent from "./HeroicInspirationSlideoverContent";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["heroicInspiration"];
}

export default function HeroicInspiration({ characterSheet, text }: Props) {
  const { isMediumSize } = useScreenSize();
  const { updateSheet } = useCharacterSheet(characterSheet.id);
  const isInspirationActive = characterSheet.heroicInspiration;

  const updateInspiration = () => {
    updateSheet({
      heroicInspiration: !isInspirationActive,
    });
  };

  const openInspirationDetails = useSlideoverManager(
    {
      title: text.heroicInspiration,
      content: <HeroicInspirationSlideoverContent text={text} />,
      deps: [text],
    },
    `proficiency-bonus`,
  );

  return isMediumSize ? (
    <div className="mt-0.75">
      <div
        className={`rounded-xs px-1.25 cursor-pointer border border-theme-1 py-0.5 text-center text-[8px] uppercase text-white ${
          isInspirationActive ? "bg-theme-1" : ""
        }`}
        role="checkbox"
        aria-checked={isInspirationActive}
        onClick={updateInspiration}
        onKeyDown={(e) => handleKeyboardEvent(e, updateInspiration)}
        tabIndex={0}
      >
        {text.heroicInspiration}
      </div>
    </div>
  ) : (
    <section className="lg:mr-1.25">
      <div>
        <div
          className="h-13.25 w-18 relative flex cursor-pointer items-center justify-center"
          role="checkbox"
          aria-checked={isInspirationActive}
          onClick={updateInspiration}
          onKeyDown={(e) => handleKeyboardEvent(e, updateInspiration)}
          tabIndex={0}
        >
          <div className="absolute inset-0 overflow-hidden">
            <HeroicInspirationFrame />
          </div>
          <div className="w-8.75 relative h-5">
            {isInspirationActive && <HeroicInspirationIcon />}
          </div>
        </div>
        <div
          className="w-17.5 text-shadow-[0.0625rem_0.0625rem_0_#ecedee,-0.0625rem_-0.0625rem_0_#ecedee,-0.0625rem_0.0625rem_0_#ecedee,0.0625rem_-0.0625rem_0_#ecedee] cursor-pointer pt-3 font-roboto-condensed text-[13px] font-bold uppercase leading-none"
          onClick={openInspirationDetails}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            handleKeyboardEvent(e, openInspirationDetails);
          }}
        >
          {text.heroicInspiration}
        </div>
      </div>
    </section>
  );
}
