import AnvilIcon from "@/assets/icons/Anvil.svg?react";
import Tippy from "@/components/Base/Tippy";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import CharacterBaseInfos from "./CharacterBaseInfos";
import CombatSection from "./CombatSection";
import CharacterHealth from "./health/CharacterHealth";
import HeroicInspiration from "./heroicInspiration/HeroicInspiration";
import LongRestButton from "./LongRestButton";
import ShortRestButton from "./ShortRestButton";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText;
}

export default function CharacterSheetHeader({
  character,
  characterSheet,
  equippedItems,
  text,
}: Props) {
  const { isXSmallSize, isSmallSize, isMediumSize } = useScreenSize();
  return (
    <div className="z-100 md:max-w-172 lg:max-w-226 xl:max-w-310 xl:pl-22.5 fixed inset-x-0 top-20 md:absolute md:top-0 md:z-0 md:mx-auto">
      <div className="z-2 h-18 py-1.25 md:min-w-auto md:px-5.5 md:h-26 lg:px-1.25 lg:h-27.5 lg:min-w-75 relative flex min-w-0 flex-1 items-center bg-[#333] px-2 font-roboto-condensed text-white md:z-0 md:bg-transparent md:pb-0 md:pt-2.5 lg:justify-between lg:pb-2">
        <CharacterBaseInfos
          character={character}
          characterSheet={characterSheet}
          deadText={text.hitPoints.dead}
        />
        {!isXSmallSize && (
          <>
            <ShortRestButton />
            <LongRestButton />
          </>
        )}
        <div className="ml-auto mr-5 lg:m-0 lg:pr-16">
          <Tippy content="Go to builder">
            <a
              className="inline-flex text-white no-underline visited:text-white"
              aria-label="Go to builder"
              href={`/characters/builder/${character.id}/className-manage`}
            >
              <AnvilIcon className="size-8" />
            </a>
          </Tippy>
        </div>
        {isMediumSize && (
          <div className="min-w-20.5 md:min-w-[initial]">
            <div className="w-20.5">
              <CharacterHealth
                character={character}
                characterSheet={characterSheet}
                equippedItems={equippedItems}
                text={text.hitPoints}
              />
              <HeroicInspiration
                characterSheet={characterSheet}
                text={text.heroicInspiration}
              />
            </div>
          </div>
        )}
      </div>
      {isSmallSize && (
        <CombatSection
          character={character}
          characterSheet={characterSheet}
          equippedItems={equippedItems}
          text={text}
        />
      )}
    </div>
  );
}
