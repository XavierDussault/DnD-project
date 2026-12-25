import AnvilIcon from "@/assets/icons/Anvil.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Link } from "react-router-dom";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import useCharacterHealth from "../hooks/useCharacterHealth";
import CharacterBaseInfos from "./CharacterBaseInfos";
import CombatSection from "./CombatSection";
import CharacterHealth from "./health/CharacterHealth";
import HeroicInspiration from "./heroicInspiration/HeroicInspiration";
import LongRestButton from "./rest/LongRestButton";
import ShortRestButton from "./rest/ShortRestButton";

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
  const { isSmallSize, isMediumSize } = useScreenSize();
  const { maxHitPoints } = useCharacterHealth(character);
  return (
    <div className="z-100 md:max-w-172 lg:max-w-226 xl:max-w-310 xl:pl-22.5 fixed inset-x-0 top-20 md:absolute md:top-0 md:z-0 md:mx-auto">
      <div className="z-2 h-18 py-1.25 md:min-w-auto md:px-5.5 md:h-26 lg:px-1.25 lg:h-27.5 lg:min-w-75 relative flex min-w-0 flex-1 items-center justify-between bg-[#333] px-2 font-roboto-condensed text-white md:z-0 md:bg-transparent md:pb-0 md:pt-2.5 lg:pb-2">
        <CharacterBaseInfos
          character={character}
          characterSheet={characterSheet}
          deadText={text.hitPoints.dead}
        />
        <div className="flex flex-col gap-4 sm:flex-row">
          <ShortRestButton
            character={character}
            characterSheet={characterSheet}
            equippedItems={equippedItems}
            maxHitPoints={maxHitPoints}
            text={text}
          />
          <LongRestButton
            character={character}
            characterSheet={characterSheet}
            maxHitPoints={maxHitPoints}
            text={text}
          />
        </div>

        <div className="mx-2 sm:ml-0 lg:m-0 lg:pr-16">
          <Link
            className="inline-flex text-white no-underline visited:text-white"
            to={`/characters/builder/${character.id}/className-manage`}
          >
            <AnvilIcon className="size-8" />
          </Link>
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
