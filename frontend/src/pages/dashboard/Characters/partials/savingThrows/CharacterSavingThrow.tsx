import ModifierFrame from "@/assets/frame/ModifierFrame.svg?react";
import SavingThrowFrame from "@/assets/frame/SavingThrowFrame.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import { displayModifier } from "~dtos/utils/commonUtils";
import useSavingThrowModifier from "../../hooks/useSavingThrowModifier";
import ProficiencyLevelIndicator from "../ProficiencyLevelIndicator";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import SavingThrowAbilitySlideoverContent from "./SavingThrowAbilitySlideoverContent";

interface Props {
  readonly ability: Ability;
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly order: number;
  readonly text: CharacterSheetText["savingThrows"];
}

export default function CharacterSavingThrow({
  ability,
  character,
  characterSheet,
  order,
  text,
}: Props) {
  const { modifier, proficiencyLevel, proficiencyLevelOverrided, overrided } =
    useSavingThrowModifier(character, characterSheet, ability);

  const modifierSign = displayModifier(modifier);

  const sliderTitle = useMemo(() => {
    return (
      <div className="flex items-center">
        <div className="mb-0.5">
          <ProficiencyLevelIndicator
            proficiencyLevel={proficiencyLevel}
            overrided={proficiencyLevelOverrided}
            text={text.proficiencyLevels}
          />
        </div>
        <div className="ml-2.5 text-[#12181c]">
          {text.savingThrow(text.abilities[ability])}
        </div>
        <div className="ml-1.25">
          <span className="inline-flex items-center align-top text-[#12181c]">
            <span className="mr-px text-sm text-[color-mix(in_srgb,#12181c_60%,transparent)]">
              {modifierSign}
            </span>
            <span>{Math.abs(modifier)}</span>
          </span>
        </div>
      </div>
    );
  }, [
    ability,
    modifier,
    modifierSign,
    proficiencyLevel,
    proficiencyLevelOverrided,
    text,
  ]);

  const sliderContent = useMemo(() => {
    return (
      <SavingThrowAbilitySlideoverContent
        characterSheet={characterSheet}
        text={text}
        ability={ability}
      />
    );
  }, [characterSheet, text, ability]);

  const openSkillDetails = useSlideoverManager(
    {
      title: sliderTitle,
      content: sliderContent,
      deps: [sliderTitle, sliderContent],
    },
    `saving-throws-${ability}`,
  );

  return (
    <div
      className="h-8.5 mb-1.25 w-26.75 lg:h-7.75 lg:w-22 relative flex cursor-pointer items-center"
      style={{ order }}
      role="button"
      tabIndex={0}
      onClick={openSkillDetails}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, openSkillDetails);
      }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <SavingThrowFrame className="size-full" />
      </div>
      <div className="w-1.25 relative">
        <ProficiencyLevelIndicator
          proficiencyLevel={proficiencyLevel}
          overrided={proficiencyLevelOverrided}
          className="-left-0.75 absolute -top-1/2 -translate-y-1/2"
          text={text.proficiencyLevels}
        />
      </div>
      <div className="flex-1 text-center font-roboto-condensed text-xs font-bold uppercase">
        <abbr title={text.abilities[ability]} aria-hidden="true">
          {text.abilities[ability].slice(0, 3)}
        </abbr>
      </div>
      <div className="z-1 lg:w-7.5 w-10 text-center text-sm font-bold">
        <button
          aria-haspopup="menu"
          className="w-10.5 lg:size-7.5 box-border inline-flex h-9 items-center justify-center rounded-sm border-0 bg-transparent text-[#394b59] lg:px-1.5"
        >
          <span
            className={`inline-flex items-center align-top ${
              overrided ? "text-[#4b8ed7]" : "text-[#12181c]"
            }`}
          >
            <span className="mr-px text-xs text-[color-mix(in_srgb,#12181c_60%,transparent)]">
              {modifierSign}
            </span>
            <span>{Math.abs(modifier)}</span>
          </span>
        </button>
        <ModifierFrame className="left-17.5 z-1 lg:h-6.25 lg:left-13.25 lg:top-0.75 absolute top-0 size-9 fill-transparent lg:w-10" />
      </div>
    </div>
  );
}
