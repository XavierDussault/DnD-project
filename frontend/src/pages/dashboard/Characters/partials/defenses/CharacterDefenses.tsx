import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { DefenseType } from "~dtos/enums/defense-type";
import useCharacterDefenses from "../../hooks/useCharacterDefenses";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import CharacterDefense from "./CharacterDefense";
import DefenseSlideoverContent from "./DefenseSlideoverContent";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["defenses"];
  readonly isMediumSize: boolean;
}

export default function CharacterDefenses({
  character,
  characterSheet,
  equippedItems,
  text,
  isMediumSize,
}: Props) {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const characterDefenses = useCharacterDefenses(
    character,
    characterSheet,
    equippedItems,
    text,
    lang,
  );

  const slideoverContent = useMemo(
    () => (
      <DefenseSlideoverContent
        defenses={characterDefenses}
        characterSheet={characterSheet}
        text={text}
      />
    ),
    [characterDefenses, characterSheet, text],
  );

  const openDefenseDetails = useSlideoverManager(
    {
      title: text.defenses,
      content: slideoverContent,
      deps: [slideoverContent],
    },
    "defenses",
  );

  return isMediumSize ? (
    <div
      className="mb-1.5 w-full md:mb-2.5"
      onClick={openDefenseDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openDefenseDetails)}
    >
      <div className="leading-3.5 py-1.25 md:p-1.25 md:leading-4.5 cursor-pointer rounded-[3px] border border-theme-1 bg-[#333] px-2 text-center font-roboto-condensed text-[10px] font-bold uppercase md:bg-white md:text-[13px] md:text-black">
        {text.defenses}
      </div>
    </div>
  ) : (
    <div
      className="relative min-w-0 flex-1 cursor-pointer overflow-hidden px-2.5 py-0"
      onClick={openDefenseDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openDefenseDetails)}
    >
      <div className="font-roboto-condensed text-[13px] font-bold uppercase">
        {text.defenses}
      </div>
      {characterDefenses.Resistance ||
      characterDefenses.Immunity ||
      characterDefenses.Vulnerability ? (
        <>
          <CharacterDefense
            type={DefenseType.RESISTANCE}
            values={characterDefenses.Resistance}
            text={text}
          />
          <CharacterDefense
            type={DefenseType.IMMUNITY}
            values={characterDefenses.Immunity}
            text={text}
          />
          <CharacterDefense
            type={DefenseType.VULNERABILITY}
            values={characterDefenses.Vulnerability}
            text={text}
          />
        </>
      ) : (
        <div className="font-roboto-condensed text-[#75838b]">
          {text.emptyDefenses}
        </div>
      )}
    </div>
  );
}
