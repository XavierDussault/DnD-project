import UnconsciousIcon from "@/assets/icons/conditions/Unconscious.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import DeathSaveIndicators from "./DeathSaveIndicators";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["hitPoints"];
}

export default function DeathIndicator({ characterSheet, text }: Props) {
  const { isMediumSize } = useScreenSize();

  return isMediumSize ? (
    <>
      <div className="text-[7px] uppercase">{text.deathSaves}</div>
      <div className="flex">
        <UnconsciousIcon className="mt-0.5 w-5 invert" />
        <div>
          <div className="flex items-center">
            <span className="w-3.75 text-xs uppercase leading-none">
              {text.failure.charAt(0)}
            </span>
            <DeathSaveIndicators
              activeIndicatorCount={characterSheet.hitPoints.deathSaves.failure}
              indicatorType="failure"
              size="small"
            />
          </div>
          <div className="flex items-center">
            <span className="w-3.75 text-xs uppercase leading-none">
              {text.success.charAt(0)}
            </span>
            <DeathSaveIndicators
              activeIndicatorCount={characterSheet.hitPoints.deathSaves.success}
              indicatorType="success"
              size="small"
            />
          </div>
        </div>
      </div>
    </>
  ) : (
    <div style={{ containerType: "size" }}>
      <div className="h-17.5 relative flex items-center justify-center">
        <UnconsciousIcon className="w-7.5 mr-2.5 mt-0" />
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center">
            <h2 className="w-18.75 text-left text-[15px] font-bold">
              {text.failure}
            </h2>
            <DeathSaveIndicators
              activeIndicatorCount={characterSheet.hitPoints.deathSaves.failure}
              indicatorType="failure"
              size="medium"
            />
          </div>
          <div className="flex items-center">
            <h2 className="w-18.75 text-left text-[15px] font-bold">
              {text.success}
            </h2>
            <DeathSaveIndicators
              activeIndicatorCount={characterSheet.hitPoints.deathSaves.success}
              indicatorType="success"
              size="medium"
            />
          </div>
        </div>
      </div>
      <h1 className="absolute left-1/2 m-0 -translate-x-1/2 p-0 font-roboto-condensed text-[13px] font-bold uppercase">
        {text.deathSaves}
      </h1>
    </div>
  );
}
