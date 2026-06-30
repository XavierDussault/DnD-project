import ArmorClassFrame from "@/assets/frame/ArmorClassFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { getArmorClassBreakdown } from "../../utils/armorClassUtils";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import ArmorClassSlideoverContent from "./ArmorClassSlideoverContent";

interface Props {
  readonly text: CharacterSheetText["armorClass"];
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly characterSheet: CharacterSheet;
}

export default function CharacterArmorClass({
  character,
  equippedItems,
  text,
  characterSheet,
}: Props) {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const { isSmallSize } = useScreenSize();
  const dexterityModifier = getAbilityScoreModifier(
    Ability.DEXTERITY,
    character.abilityScores,
    equippedItems,
  );
  const armorClassBreakdown = useMemo(
    () =>
      getArmorClassBreakdown(
        character,
        equippedItems,
        dexterityModifier,
        characterSheet,
        lang,
        text.equipmentNames,
      ),
    [
      character,
      equippedItems,
      dexterityModifier,
      characterSheet,
      lang,
      text.equipmentNames,
    ],
  );

  const sliderTitle = useMemo(() => {
    const scoreOverriden = characterSheet.armorClass.currentAC.score !== null;
    return (
      <>
        {`${text.slideover.armorClass}: ${
          armorClassBreakdown.totalArmorClass
        } ${scoreOverriden ? "*" : ""}`}
        {scoreOverriden && (
          <span className="ml-2.5 font-roboto text-sm font-normal text-[#75838b]">{`(${
            characterSheet.armorClass.currentAC.notes === null
              ? text.slideover.override
              : characterSheet.armorClass.currentAC.notes
          })`}</span>
        )}
      </>
    );
  }, [
    armorClassBreakdown.totalArmorClass,
    characterSheet.armorClass.currentAC,
    text.slideover,
  ]);

  const sliderContent = useMemo(() => {
    return (
      <ArmorClassSlideoverContent
        text={text}
        dexterityModifier={dexterityModifier}
        character={character}
        equippedItems={equippedItems}
        lang={lang}
        characterSheet={characterSheet}
      />
    );
  }, [character, characterSheet, dexterityModifier, equippedItems, lang, text]);

  const openArmorClassDetails = useSlideoverManager(
    {
      title: sliderTitle,
      content: sliderContent,
      deps: [sliderTitle, sliderContent],
    },
    "armorClass",
  );

  return isSmallSize ? (
    <div
      className="relative mr-2.5 cursor-pointer text-center"
      onClick={openArmorClassDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, openArmorClassDetails);
      }}
    >
      <div className="text-xs">
        <div className="font-roboto-condensed text-[11px] font-bold uppercase">
          {text.topLine}
        </div>
      </div>
      <div className="leading-6.75 text-[26px] font-medium">
        {armorClassBreakdown.totalArmorClass}
      </div>
      <div className="font-[13px]">
        <div className="font-roboto-condensed text-[11px] font-bold uppercase">
          {text.bottomLine}
        </div>
      </div>
    </div>
  ) : (
    <div className="mr-4.5 lg:w-26.25 lg:m-0">
      <section
        className="h-22.5 w-19.75 relative flex flex-col justify-center text-center font-bold uppercase leading-none lg:mx-auto lg:my-0"
        onClick={openArmorClassDetails}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          handleKeyboardEvent(e, openArmorClassDetails);
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <ArmorClassFrame className="size-full" />
        </div>
        <div className="relative text-[10px] text-[#75838b]">
          {text.topLine}
        </div>
        <div className="relative text-[26px] tracking-[-1px] text-black">
          {armorClassBreakdown.totalArmorClass}
        </div>
        <div className="relative text-[10px] text-[#75838b]">
          {text.bottomLine}
        </div>
      </section>
    </div>
  );
}
