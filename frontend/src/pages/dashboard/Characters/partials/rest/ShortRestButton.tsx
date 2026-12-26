import ShortRestIcon from "@/assets/icons/ShortRest.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import RestButton from "./RestButton";
import ShortRestSlideoverContent from "./ShortRestSlideoverContent";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly maxHitPoints: number;
  readonly text: CharacterSheetText;
}

export default function ShortRestButton({
  character,
  characterSheet,
  equippedItems,
  maxHitPoints,
  text,
}: Props) {
  const openShortRest = useSlideoverManager(
    {
      title: text.rest.short.title,
      content: (
        <ShortRestSlideoverContent
          character={character}
          characterSheet={characterSheet}
          equippedItems={equippedItems}
          maxHitPoints={maxHitPoints}
          text={text.rest}
          actionText={text.actions}
        />
      ),
      deps: [character, characterSheet, equippedItems, maxHitPoints, text],
    },
    "short-rest",
  );

  return (
    <RestButton
      icon={<ShortRestIcon />}
      label={text.rest.shortLabel}
      onClick={openShortRest}
    />
  );
}
