import AbilityFrame from "@/assets/frame/AbilityFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import {
  getAbilityScoreModifier,
  getTotalAbilityScore,
} from "~dtos/constants/utils/classes-utils";
import { AbilityScores } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";

interface Props {
  readonly abilities: AbilityScores;
}

export default function CharacterAbilities({ abilities }: Props) {
  const {isMediumSize} = useScreenSize()
  return (
    <section className="lg:w-115.75 flex flex-wrap justify-center md:justify-between">
      {Object.entries(abilities).map(([abilityName, _abilityScore]) => {
        const modifier = getAbilityScoreModifier(
          abilityName as Ability,
          abilities,
        );
        const totalScore = getTotalAbilityScore(
          abilityName as Ability,
          abilities,
        );

        return (
          <div
            key={abilityName}
            className="flex w-1/3 justify-center p-2.5 md:w-auto lg:block lg:cursor-pointer lg:justify-normal lg:p-0"
          >
            <div className="w-20.25 h-23.75 lg:h-19.5 lg:w-16.5 relative text-center">
              <div className="absolute inset-0 overflow-hidden">
                <AbilityFrame className="size-full" />
              </div>
              <div className="relative pt-2">
                <span className="font-roboto-condensed text-[10px] font-bold uppercase text-[#75838b] lg:block lg:text-xs">
                  {isMediumSize ? abilityName : abilityName.slice(0, 3)}
                </span>
              </div>
              <div className="relative -top-0.5 text-[26px] font-medium text-[#242528] lg:text-[22px]">
                <button
                  aria-haspopup="menu"
                  className="h-8.5 w-15 lg:h-6.5 relative box-border inline-flex cursor-pointer items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent align-baseline font-roboto text-[100%] lg:w-12"
                >
                  <span className="relative inline-flex items-center align-top text-[#12181c]">
                    <span className="mr-px text-[1.25rem] text-[color-mix(in_srgb,#12181c_60%,transparent)]">
                      {modifier >= 0 ? "+" : "-"}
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
      })}
    </section>
  );
}
