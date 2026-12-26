import RectangleFrame from "@/assets/frame/RectangleFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import CharacterConditions from "./conditions/CharacterConditions";
import CharacterDefenses from "./defenses/CharacterDefenses";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText;
}

export default function CharacterStatuses({
  character,
  characterSheet,
  equippedItems,
  text,
}: Props) {
  const { isMediumSize } = useScreenSize();

  return isMediumSize ? (
    <div className="md:w-55 relative mr-0 cursor-pointer items-center text-center md:flex">
      <div className="flex flex-1 flex-col items-center">
        <CharacterDefenses
          character={character}
          characterSheet={characterSheet}
          equippedItems={equippedItems}
          isMediumSize={isMediumSize}
          text={text.defenses}
        />
        <CharacterConditions
          characterSheet={characterSheet}
          isMediumSize={isMediumSize}
          text={text.conditions}
        />
      </div>
    </div>
  ) : (
    <section className="pl-1.25 min-w-0 flex-1">
      <div className="h-23.75 relative flex p-2.5">
        <div className="absolute inset-0 overflow-hidden">
          <RectangleFrame className="h-23.75 w-full" />
        </div>
        <CharacterDefenses
          character={character}
          characterSheet={characterSheet}
          equippedItems={equippedItems}
          text={text.defenses}
          isMediumSize={isMediumSize}
        />
        <CharacterConditions
          characterSheet={characterSheet}
          isMediumSize={isMediumSize}
          text={text.conditions}
        />
      </div>
    </section>
  );
}
