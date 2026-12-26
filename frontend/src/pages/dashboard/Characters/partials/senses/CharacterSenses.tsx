import MediumFrame from "@/assets/frame/MediumFrame.svg?react";
import SenseFrame from "@/assets/frame/SenseFrame.svg?react";
import Tippy from "@/components/Base/Tippy";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { INSIGHT, INVESTIGATION, PERCEPTION } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { SightType } from "~dtos/enums/sight-type";
import { getFeatPassiveSkillBonus } from "~dtos/utils/featUtils";
import useCharacterSights from "../../hooks/useCharacterSights";
import useSkillModifier from "../../hooks/useSkillModifier";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import SensesSlideoverContent from "./SensesSlideoverContent";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["senses"];
}

export default function CharacterSenses({
  character,
  characterSheet,
  equippedItems,
  text,
}: Props) {
  const characterSight = useCharacterSights(character, equippedItems);

  const {
    modifier: perceptionModifier,
    hasAdvantage: hasPerceptionAdvantage,
    hasDisadvantage: hasPerceptionDisadvantage,
  } = useSkillModifier(character, characterSheet, equippedItems, PERCEPTION);
  const {
    modifier: insightModifier,
    hasAdvantage: hasInsightAdvantage,
    hasDisadvantage: hasInsightDisadvantage,
  } = useSkillModifier(character, characterSheet, equippedItems, INSIGHT);
  const {
    modifier: investigationModifier,
    hasAdvantage: hasInvestigationAdvantage,
    hasDisadvantage: hasInvestigationDisadvantage,
  } = useSkillModifier(character, characterSheet, equippedItems, INVESTIGATION);

  const addPassiveAdvantageDisadvantage = (
    modifier: number,
    hasAdvantage: boolean,
    hasDisadvantage: boolean,
  ) => {
    modifier += hasAdvantage ? 5 : 0;
    modifier -= hasDisadvantage ? 5 : 0;
    return modifier;
  };

  const passivePerception =
    characterSheet.senses.passivePerception.score ??
    addPassiveAdvantageDisadvantage(
      10 +
        perceptionModifier +
        getFeatPassiveSkillBonus(character, PERCEPTION.name),
      hasPerceptionAdvantage,
      hasPerceptionDisadvantage,
    );
  const passiveInsight =
    characterSheet.senses.passiveInsight.score ??
    addPassiveAdvantageDisadvantage(
      10 + insightModifier + getFeatPassiveSkillBonus(character, INSIGHT.name),
      hasInsightAdvantage,
      hasInsightDisadvantage,
    );
  const passiveInvestigation =
    characterSheet.senses.passiveInvestigation.score ??
    addPassiveAdvantageDisadvantage(
      10 +
        investigationModifier +
        getFeatPassiveSkillBonus(character, INVESTIGATION.name),
      hasInvestigationAdvantage,
      hasInvestigationDisadvantage,
    );

  const sensesDisplay = () => {
    const senses: string[] = [];

    if (characterSheet?.senses) {
      Object.values(SightType).forEach((sight) => {
        const range =
          characterSheet.senses[sight].range || characterSight[sight];
        if (range) {
          senses.push(`${text.sightsTypes[sight]} ${range} ${text.feet}`);
        }
      });
    }

    return senses.join(", ");
  };

  const openSensesDetails = useSlideoverManager(
    {
      title: text.senses,
      content: (
        <SensesSlideoverContent
          passiveSkills={{
            passivePerception,
            passiveInvestigation,
            passiveInsight,
          }}
          characterSight={characterSight}
          characterSheet={characterSheet}
          text={text}
        />
      ),
      deps: [
        characterSheet,
        characterSight,
        passivePerception,
        passiveInvestigation,
        passiveInsight,
      ],
    },
    `senses`,
  );

  return (
    <div
      className="lg:top-50.5 md:relative md:mt-3.5 lg:absolute lg:left-0"
      onClick={openSensesDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, openSensesDetails);
      }}
    >
      <section className="py-3.25 lg:w-55.5 h-55 md:h-50  md:w-70.25 relative flex w-full flex-col px-4">
        <div className="absolute inset-0 overflow-hidden">
          <MediumFrame className=" h-55 md:h-50  w-full" />
        </div>
        <div className="cursor-pointer bg-white md:relative md:bg-transparent">
          <div className="max-w-60.25 mx-auto w-full items-center">
            <div className="h-8.5 mb-1.25 lg:w-47.5 relative mx-auto mt-0 w-full">
              <div className="absolute inset-0 overflow-hidden">
                <SenseFrame className="h-8.5 w-full" />
              </div>
              <div className="relative left-1.5 top-2 inline-flex items-center gap-5 text-center text-sm font-bold lg:left-0.5">
                <div className="w-8.75 text-center">{passivePerception}</div>
                <div className="text-[10px] uppercase">
                  {text.passivePerception}
                </div>
              </div>
            </div>
            <div className="h-8.5 mb-1.25 max-w-60.25 lg:w-47.5 relative mx-auto mt-0 w-full">
              <div className="absolute inset-0 overflow-hidden">
                <SenseFrame className="h-8.5 w-full" />
              </div>
              <div className="relative left-1.5 top-2 inline-flex items-center gap-5 text-center text-sm font-bold lg:left-0.5">
                <div className="w-8.75 text-center">{passiveInvestigation}</div>
                <div className="text-[10px] uppercase">
                  {text.passiveInvestigation}
                </div>
              </div>
            </div>
            <div className="h-8.5 mb-1.25 max-w-60.25 lg:w-47.5 relative mx-auto mt-0 w-full">
              <div className="absolute inset-0 overflow-hidden">
                <SenseFrame className="h-8.5 w-full" />
              </div>
              <div className="relative left-1.5 top-2 inline-flex items-center gap-5 text-center text-sm font-bold lg:left-0.5">
                <div className="w-8.75 text-center">{passiveInsight}</div>
                <div className="text-[10px] uppercase">
                  {text.passiveInsight}
                </div>
              </div>
            </div>
          </div>
          {sensesDisplay().length > 0 ? (
            <div className="md:h-10.75 mt-2.5 flex flex-wrap items-center justify-center text-center font-roboto-condensed leading-[1.2] md:mt-1.5 md:overflow-hidden md:text-sm lg:text-xs">
              {sensesDisplay()}
            </div>
          ) : (
            <div className="md:h-10.75 mt-2.5 flex flex-wrap items-center justify-center text-center font-roboto-condensed leading-[1.2] text-[#75838b] md:mt-1.5 md:overflow-hidden md:text-sm">
              {text.additionalSenses}
            </div>
          )}
        </div>
        <div className="md:bottom-1.25 mt-auto text-center font-roboto-condensed text-sm font-bold uppercase md:absolute md:inset-x-0 md:flex md:justify-center md:bg-none md:p-0 md:text-[13px]">
          <Tippy content={text.manage} className="inline-flex items-center">
            <span className="align-middlen relative inline-flex cursor-pointer">
              {text.senses}
            </span>
            <span className="ml-0.75 bg-gear bg-size-[16px_16px] inline-block size-4 align-top"></span>
          </Tippy>
        </div>
      </section>
    </div>
  );
}
