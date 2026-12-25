import LongRestIcon from "@/assets/icons/LongRest.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import LongRestSlideoverContent from "./LongRestSlideoverContent";
import RestButton from "./RestButton";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly maxHitPoints: number;
  readonly text: CharacterSheetText;
}

export default function LongRestButton({
  character,
  characterSheet,
  maxHitPoints,
  text,
}: Props) {
  const openLongRest = useSlideoverManager(
    {
      title: text.rest.long.title,
      content: (
        <LongRestSlideoverContent
          character={character}
          characterSheet={characterSheet}
          maxHitPoints={maxHitPoints}
          text={text.rest}
          actionText={text.actions}
        />
      ),
      deps: [character, characterSheet, maxHitPoints, text],
    },
    "long-rest",
  );

  return (
    <RestButton
      icon={<LongRestIcon />}
      label={text.rest.longLabel}
      onClick={openLongRest}
    />
  );
}
