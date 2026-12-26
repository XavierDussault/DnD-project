import RectangleFrame from "@/assets/frame/RectangleFrame.svg?react";
import Tippy from "@/components/Base/Tippy";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import ProficienciesSlideoverContent from "./ProficienciesSlideoverContent";
import ProficiencyGroups from "./ProficiencyGroups";

interface Prop {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly lang: string;
  readonly text: CharacterSheetText["proficiencies"];
}

export default function CharacterProficiencies({
  character,
  characterSheet,
  equippedItems,
  lang,
  text,
}: Prop) {
  const openProficienciesDetails = useSlideoverManager(
    {
      title: text.proficienciesAndTraining,
      content: (
        <ProficienciesSlideoverContent
          character={character}
          equippedItems={equippedItems}
          lang={lang}
          characterSheet={characterSheet}
          text={text}
        />
      ),
      deps: [character, equippedItems, lang, characterSheet],
    },
    "proficiencies",
  );

  return (
    <div className="px-6.5 pb-17.5 lg:top-104.25 mx-0 pt-2.5 md:relative md:mt-3.5 md:p-0 lg:absolute lg:left-0">
      <section
        className="md:w-69.5 lg:w-55.5 md:h-84.5 lg:h-82.5 mx-2.5 mt-0 flex flex-col px-2.5 pb-2.5 pt-0 md:relative md:m-0 md:p-5 md:pt-2.5 lg:py-1.5"
        onClick={openProficienciesDetails}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, openProficienciesDetails)}
      >
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <RectangleFrame className="h-87.5 md:h-84.5 lg:h-82.5 w-full" />
        </div>
        <ProficiencyGroups
          character={character}
          characterSheet={characterSheet}
          equippedItems={equippedItems}
          lang={lang}
          text={text}
          className="h-75 cursor-pointer py-3 md:relative md:overflow-y-auto"
        />
        <div className="md:bottom-1.25 mt-auto text-center font-roboto-condensed text-sm font-bold uppercase md:absolute md:inset-x-0 md:flex md:justify-center md:bg-none md:p-0 md:text-[13px]">
          <Tippy content={text.manage} className="inline-flex items-center">
            <span className="align-middlen relative inline-flex cursor-pointer">
              {text.proficienciesAndTraining}
            </span>
            <span className="ml-0.75 bg-gear bg-size-[16px_16px] inline-block size-4 align-top"></span>
          </Tippy>
        </div>
      </section>
    </div>
  );
}
