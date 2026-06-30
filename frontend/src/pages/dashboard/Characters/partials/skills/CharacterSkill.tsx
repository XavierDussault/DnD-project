import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import useSkillAdvantageDisadvantage from "../../hooks/useSkillAdvantageDisadvantage";
import useSkillModifier from "../../hooks/useSkillModifier";
import ProficiencyLevelIndicator from "../ProficiencyLevelIndicator";
import SkillAdjustment from "../skillStatus/SkillAdjustment";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import SkillSlideoverContent from "./SkillSlideoverContent";

interface Props {
  readonly skill: Skill;
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["skills"];
  readonly lang: string;
}

export default function CharacterSkill({
  skill,
  character,
  characterSheet,
  equippedItems,
  text,
  lang,
}: Props) {
  const {
    modifier,
    proficiencyLevel,
    proficiencyLevelOverrided,
    abilityOverride,
    overrided,
    skillAbility,
  } = useSkillModifier(character, characterSheet, equippedItems, skill);

  const {
    hasAdvantage,
    hasDisadvantage,
    advantageItems,
    disadvantageItems,
    advantageClassFeatures,
    advantageFeats,
  } = useSkillAdvantageDisadvantage(character, equippedItems, skill);

  const skillName = text.skills[skill.name] || skill.name;
  const modifierAbbreviation = text.abilities[skillAbility]
    .substring(0, 3)
    .toUpperCase();
  const modifierSign = modifier >= 0 ? "+" : "-";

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
        <div className="ml-2.5 text-[#75838b]">{modifierAbbreviation}</div>
        <div className="ml-2.5">{skillName}</div>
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
    modifier,
    modifierAbbreviation,
    modifierSign,
    proficiencyLevel,
    proficiencyLevelOverrided,
    skillName,
    text,
  ]);

  const sliderContent = useMemo(() => {
    return (
      <SkillSlideoverContent
        character={character}
        characterSheet={characterSheet}
        advantageItems={advantageItems}
        disadvantageItems={disadvantageItems}
        advantageClassFeatures={advantageClassFeatures}
        advantageFeats={advantageFeats}
        text={text}
        skill={skill}
        lang={lang}
      />
    );
  }, [
    character,
    characterSheet,
    advantageItems,
    disadvantageItems,
    advantageClassFeatures,
    advantageFeats,
    text,
    skill,
    lang,
  ]);

  const openSkillDetails = useSlideoverManager(
    {
      title: sliderTitle,
      content: sliderContent,
      deps: [sliderTitle, sliderContent],
    },
    `skill-${skill.name}`,
  );

  return (
    <div
      className="mb-1.25 flex cursor-pointer items-center"
      role="row"
      onClick={openSkillDetails}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, openSkillDetails);
      }}
      tabIndex={0}
    >
      <div className="pl-0.75 w-7.5 flex items-center" role="cell">
        <ProficiencyLevelIndicator
          proficiencyLevel={proficiencyLevel}
          overrided={proficiencyLevelOverrided}
          text={text.proficiencyLevels}
        />
      </div>
      <div
        className={`px-1.25s w-10 py-0 text-xs font-bold uppercase ${
          abilityOverride ? "text-[#1c9aef]" : "text-[#75838b] "
        }`}
        role="cell"
      >
        {modifierAbbreviation}
      </div>
      <div
        className="flex-1 self-end border-b border-[#d8d8d8] px-0 py-4 font-roboto-condensed text-[14px] lg:py-1.5"
        role="cell"
      >
        {skillName}
      </div>
      {(hasAdvantage || hasDisadvantage) && (
        <SkillAdjustment
          hasAdvantage={hasAdvantage}
          hasDisadvantage={hasDisadvantage}
        />
      )}

      <div
        className="p-1.25 self-end border-b border-[#d8d8d8] text-right text-[14px] font-bold"
        role="cell"
      >
        <button
          type="button"
          aria-haspopup="menu"
          onClick={openSkillDetails}
          className="box-border inline-flex size-10 cursor-pointer items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent text-[20px] text-[#394b59] lg:h-6"
        >
          <span
            className={`inline-flex items-center align-top ${
              overrided ? "text-[#4b8ed7]" : "text-[#12181c]"
            }`}
          >
            <span className="mr-px text-sm text-[color-mix(in_srgb,#12181c_60%,transparent)]">
              {modifierSign}
            </span>
            <span>{Math.abs(modifier)}</span>
          </span>
        </button>
      </div>
    </div>
  );
}
