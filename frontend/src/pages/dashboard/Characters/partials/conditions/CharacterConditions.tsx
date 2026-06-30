import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Condition } from "~dtos/enums/conditions";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import ConditionsSlideoverContent from "./ConditionsSlideoverContent";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly isMediumSize: boolean;
  readonly text: CharacterSheetText["conditions"];
}

export default function CharacterConditions({
  characterSheet,
  isMediumSize,
  text,
}: Props) {
  const sliderContent = useMemo(() => {
    return (
      <ConditionsSlideoverContent text={text} characterSheet={characterSheet} />
    );
  }, [text, characterSheet]);

  const openConditionsDetails = useSlideoverManager(
    {
      title: text.conditions,
      content: sliderContent,
      deps: [sliderContent],
    },
    "conditions",
  );

  const activeConditions = Object.entries(characterSheet.conditions)
    .sort((a, b) =>
      (text.conditionNames[a[0] as Condition] ?? text.exhaustion).localeCompare(
        text.conditionNames[b[0] as Condition] ?? text.exhaustion,
      ),
    )
    .filter(
      ([condition, isActive]) => condition !== "exhaustionLevel" && isActive,
    )
    .map(([conditionName]) => text.conditionNames[conditionName as Condition]);

  if (characterSheet.conditions.exhaustionLevel) {
    activeConditions.push(
      `${text.exhaustion} (${text.level} ${characterSheet.conditions.exhaustionLevel})`,
    );
  }

  return isMediumSize ? (
    <div
      className="mb-0 w-full"
      onClick={openConditionsDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openConditionsDetails)}
    >
      <div className="leading-3.5 py-1.25 md:p-1.25 md:leading-4.5 cursor-pointer rounded-[3px] border border-theme-1 bg-[#333] px-2 text-center font-roboto-condensed text-[10px] font-bold  uppercase md:bg-white md:text-[13px] md:text-black">
        {text.conditions}
      </div>
    </div>
  ) : (
    <div
      className="relative min-w-0 flex-1 cursor-pointer overflow-hidden border-l border-[#d8d8d8] px-2.5 py-0"
      onClick={openConditionsDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openConditionsDetails)}
    >
      <div className="font-roboto-condensed text-[13px] font-bold uppercase ">
        {text.conditions}
      </div>
      <div className="max-h-14.25 overflow-hidden">
        {activeConditions.length > 0 ? (
          activeConditions.map((label, index) => (
            <span key={label}>
              {label}
              {index < activeConditions.length - 1 && ", "}
            </span>
          ))
        ) : (
          <div className="font-roboto-condensed text-[#75838b]">
            {text.noConditions}
          </div>
        )}
      </div>
    </div>
  );
}
