import AbilityFrame from "@/assets/frame/AbilityFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { ComponentType, ReactNode, SVGProps } from "react";
import {
  getAbilityScoreModifier,
  getTotalAbilityScore,
} from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { displayModifier } from "~dtos/utils/commonUtils";
import { useSlideoverManager } from "../slideover/useSlideoverManager";

interface Props {
  readonly character: Character;
  readonly ability: Ability;
  readonly icon: ComponentType<SVGProps<SVGSVGElement>>;
  readonly abilitySlideover: ReactNode;
  readonly text: CharacterSheetText["abilities"];
  readonly equippedItems: Inventory["items"];
}

export default function CharacterAbility({
  character,
  ability,
  icon,
  abilitySlideover,
  text,
  equippedItems,
}: Props) {
  const { isMediumSize } = useScreenSize();
  const modifier = getAbilityScoreModifier(
    ability,
    character.abilityScores,
    equippedItems,
  );
  const totalScore = getTotalAbilityScore(
    ability,
    equippedItems,
    character.abilityScores,
  );
  const Icon = icon;

  const openAbilityDetails = useSlideoverManager(
    {
      title: (
        <div className="mb-2.5 flex items-center">
          <div className="min-w-0 self-start">
            <Icon className="inline-flex size-8 invert" />
          </div>
          <h1 className="ml-1.25 mr-0 mt-1 flex-1 font-roboto-condensed text-[18px] font-bold leading-[1.2]">
            {`${text.abilityNames[ability]} ${totalScore}`}
            <span className="ml-1.25 inline-flex align-middle font-roboto text-base font-normal">
              {"("}
              <span className="inline-flex items-center align-middle text-[#12181c]">
                <span className="mr-px text-sm text-[color-mix(in_srgb,#12181c_60%,transparent)]">
                  {displayModifier(modifier)}
                </span>
                <span>{Math.abs(modifier)}</span>
              </span>
              {")"}
            </span>
          </h1>
        </div>
      ),
      content: abilitySlideover,
      deps: [character],
    },
    `character-ability-${ability}`,
  );

  return (
    <div
      className="flex w-1/3 justify-center p-2.5 md:w-auto lg:block lg:cursor-pointer lg:justify-normal lg:p-0"
      onClick={openAbilityDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openAbilityDetails)}
    >
      <div className="w-20.25 h-23.75 lg:h-19.5 lg:w-16.5 relative text-center">
        <div className="absolute inset-0 overflow-hidden">
          <AbilityFrame className="size-full" />
        </div>
        <div className="relative pt-2">
          <span className="font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b] lg:block lg:text-xs">
            {isMediumSize
              ? text.abilityNames[ability]
              : text.abilityNames[ability].slice(0, 3)}
          </span>
        </div>
        <div className="relative -top-0.5 text-[26px] font-medium text-[#242528] lg:text-[22px]">
          <button
            type="button"
            aria-haspopup="menu"
            className="h-8.5 w-15 lg:h-6.5 relative box-border inline-flex cursor-pointer items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent align-baseline font-roboto text-[100%] lg:w-12"
          >
            <span className="relative inline-flex items-center align-top text-[#12181c]">
              <span className="mr-px text-[1.25rem] text-[color-mix(in_srgb,#12181c_60%,transparent)]">
                {displayModifier(modifier)}
              </span>
              <span>{Math.abs(modifier)}</span>
            </span>
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-1 text-base font-bold lg:bottom-px">
          {totalScore}
        </div>
      </div>
    </div>
  );
}
