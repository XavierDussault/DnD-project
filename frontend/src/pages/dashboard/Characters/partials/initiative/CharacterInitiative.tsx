import InitiativeFrame from "@/assets/frame/InitiativeFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { isAbilityWithEquipmentDisadvantage } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { displayModifier } from "~dtos/utils/commonUtils";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import useCharacterClasses from "../../hooks/useCharacterClasses";
import useInitiativeModifier from "../../hooks/useInitiativeModifier";
import RollModifier from "../skillStatus/RollModifier";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import InitiativeSlideoverContent from "./InitiativeSlideoverContent";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["initiative"];
  readonly equippedItems: Inventory["items"];
}

function computeAdvantageDisadvantage(
  character: Character,
  characterSheet: CharacterSheet,
  equippedItems: Inventory["items"],
  characterClasses: ReturnType<typeof useCharacterClasses>,
): { hasAdvantage: boolean; hasDisadvantage: boolean } {
  const hasAdvantage =
    equippedItems.some((item) => {
      const equipment = getActiveEquipment(item);
      return equipment?.initiativeAdvantage;
    }) ||
    characterClasses.some(
      (characterClass) =>
        characterClass.unlockedFeatures?.some(
          (feature) => feature.initiativeAdvantage,
        ),
    );

  const hasDisadvantage = equippedItems.some((item) => {
    const equipment = getActiveEquipment(item);
    return isAbilityWithEquipmentDisadvantage(
      character,
      characterSheet,
      Ability.DEXTERITY,
      equipment,
    );
  });

  return { hasAdvantage, hasDisadvantage };
}

export default function CharacterInitiative({
  character,
  characterSheet,
  text,
  equippedItems,
}: Props) {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const { isSmallSize } = useScreenSize();
  const characterClasses = useCharacterClasses(character);
  const initiativeModifier = useInitiativeModifier(character, equippedItems);
  const modifierSign = displayModifier(initiativeModifier);

  const { hasAdvantage, hasDisadvantage } = computeAdvantageDisadvantage(
    character,
    characterSheet,
    equippedItems,
    characterClasses,
  );

  const sliderTitle = useMemo(() => {
    return (
      <>
        <RollModifier
          hasAdvantage={hasAdvantage}
          hasDisadvantage={hasDisadvantage}
          className="mr-1.25"
          lang={lang}
        />
        {text.label}
        <span className="ml-1.25 inline-flex align-middle font-roboto text-sm font-normal">
          {"("}
          <span className="inline-flex items-center align-middle">
            <span className="mr-px text-xs text-[color-mix(in_srgb,#12181c_60%,transparent)]">
              {modifierSign}
            </span>
            <span>{Math.abs(initiativeModifier)}</span>
          </span>
          {")"}
        </span>
      </>
    );
  }, [
    initiativeModifier,
    hasAdvantage,
    hasDisadvantage,
    lang,
    modifierSign,
    text.label,
  ]);

  const sliderContent = useMemo(() => {
    return (
      <InitiativeSlideoverContent
        text={text}
        initiativeModifier={initiativeModifier}
        hasAdvantage={hasAdvantage}
        hasDisadvantage={hasDisadvantage}
      />
    );
  }, [initiativeModifier, hasAdvantage, hasDisadvantage, text]);

  const openInitiativeDetails = useSlideoverManager(
    {
      title: sliderTitle,
      content: sliderContent,
      deps: [sliderTitle, sliderContent],
    },
    "initiative",
  );

  const renderInitiativeButton = () => {
    return (
      <button
        type="button"
        aria-haspopup="menu"
        className="md:h-8.5 box-border inline-flex cursor-pointer items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent px-1.5 py-px text-white md:relative md:w-12 md:text-[#394b59]"
      >
        <span className="relative inline-flex items-center align-top md:text-[color-mix(in_srgb,#12181c_60%,transparent)]">
          <span className="mr-px text-[1.25rem] text-[#75838b]">
            {modifierSign}
          </span>
          <span>{Math.abs(initiativeModifier)}</span>
        </span>
      </button>
    );
  };

  return isSmallSize ? (
    <section
      className="relative mr-2.5 cursor-pointer text-center"
      onClick={openInitiativeDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => handleKeyboardEvent(event, openInitiativeDetails)}
    >
      <div className="leading-6.75 text-[26px] font-medium">
        {renderInitiativeButton()}
      </div>
      <div className="absolute left-[102%] top-[-21%] -translate-x-1/2">
        <RollModifier
          hasAdvantage={hasAdvantage}
          hasDisadvantage={hasDisadvantage}
          lang={lang}
        />
      </div>
      <div className="font-roboto-condensed text-[11px] font-bold uppercase">
        {text.label}
      </div>
    </section>
  ) : (
    <div className="md:mr-3.75 lg:w-26.25 pt-2 lg:m-0">
      <section
        className="w-17.5 relative mx-auto my-0 cursor-pointer"
        onClick={openInitiativeDetails}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => handleKeyboardEvent(event, openInitiativeDetails)}
      >
        <div className="mb-0.75 text-shadow-[0.0625rem_0.0625rem_0_#ecedee,-0.0625rem_-0.0625rem_0_#ecedee,-0.0625rem_0.0625rem_0_#ecedee,0.0625rem_-0.0625rem_0_#ecedee] text-center font-roboto-condensed text-[13px] font-bold uppercase text-black">
          {text.label}
        </div>
        <div className="h-11.25 w-17.5 relative flex items-center justify-center text-center text-[1.625rem] uppercase tracking-[-1px]">
          <div className="absolute inset-0 overflow-hidden">
            <InitiativeFrame />
          </div>
          {renderInitiativeButton()}
        </div>
        <div className="absolute bottom-0 left-1.5">
          <RollModifier
            hasAdvantage={hasAdvantage}
            hasDisadvantage={hasDisadvantage}
            lang={lang}
          />
        </div>
      </section>
    </div>
  );
}
