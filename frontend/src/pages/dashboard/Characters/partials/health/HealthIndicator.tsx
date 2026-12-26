import { InputField } from "@/components/Base/Form/InputField";
import { useFormContext } from "@/hooks/useFormContext";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useEffect, useState } from "react";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import { calculateNewHitPoints } from "../../utils/healthUtils";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly totalHP: number;
  readonly text: CharacterSheetText["hitPoints"];
}

export default function HealthIndicator({
  characterSheet,
  totalHP,
  text,
}: Props) {
  const [isEditingCurrentHp, setIsEditingCurrentHp] = useState(false);
  const [isEditingTempHp, setIsEditingTempHp] = useState(false);

  const { updateSheet } = useCharacterSheet(characterSheet.id);
  const { getValues, setFocus } = useFormContext();
  const { isMediumSize } = useScreenSize();

  useEffect(() => {
    if (isEditingCurrentHp) {
      setFocus("hitPoints.currentHP", { shouldSelect: true });
    }
  }, [isEditingCurrentHp, setFocus]);

  useEffect(() => {
    if (isEditingTempHp) {
      setFocus("hitPoints.temporaryHP", { shouldSelect: true });
    }
  }, [isEditingTempHp, setFocus]);

  const handleChangeHP = (value: string, factor: number) => {
    const parsedValue =
      value && !Number.isNaN(value) ? Number.parseInt(value, 10) : 0;

    const addedHP = parsedValue * factor;

    let newTempHp = characterSheet.hitPoints.temporaryHP;
    if (characterSheet.hitPoints.temporaryHP > 0 && addedHP < 0) {
      if (Math.abs(addedHP) >= characterSheet.hitPoints.temporaryHP) {
        newTempHp = 0;
      } else {
        newTempHp = characterSheet.hitPoints.temporaryHP + addedHP;
      }
    }

    const newCurrentHP = calculateNewHitPoints(
      characterSheet.hitPoints,
      addedHP,
    );

    let clipedValue = newCurrentHP;

    if (newCurrentHP > totalHP) {
      clipedValue = totalHP;
    } else if (newCurrentHP < 0) {
      clipedValue = 0;
    }

    updateSheet({
      hitPoints: {
        currentHP: clipedValue,
        temporaryHP: newTempHp,
        deathSaves: {
          failure: newCurrentHP <= -totalHP ? 3 : 0,
        },
      },
    });
  };

  const handleUpdateHP = (
    field: "currentHP" | "temporaryHP",
    value: string,
  ) => {
    const parsedValue =
      value && !Number.isNaN(value) ? Number.parseInt(value, 10) : 0;

    if (parsedValue !== characterSheet.hitPoints[field]) {
      updateSheet({ hitPoints: { [field]: parsedValue } });
    }
  };

  return isMediumSize ? (
    <>
      <div className="text-[7px] uppercase">{text.hitPoints}</div>
      <div className="text-[20px] leading-none tracking-[-1px] text-white">
        <span>{characterSheet.hitPoints.currentHP}</span>
        <span className="px-0.75 py-0">/</span>
        <span>{totalHP}</span>
      </div>
    </>
  ) : (
    <div className="relative flex max-h-full flex-row py-2 pl-4 pr-1">
      <h1 className="absolute bottom-1.5 left-1/2 m-0 -translate-x-1/2 p-0 font-roboto-condensed text-[13px] font-bold uppercase text-[#12181c]">
        {text.hitPoints}
      </h1>
      <div className="gap-0.75 flex flex-col">
        <button
          className="gap-1.25 py-1.25 duration-250 box-border inline-flex cursor-pointer items-center justify-center rounded-sm border border-theme-1 bg-transparent px-2.5 font-roboto-condensed text-[8px] font-medium uppercase leading-none tracking-normal text-[#40d250] no-underline transition-all hover:bg-[#fefefe] hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)] focus:bg-[#fefefe] focus:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]"
          onClick={(e) => {
            e.stopPropagation();
            handleChangeHP(getValues("changeHP"), 1);
          }}
        >
          {text.heal}
        </button>
        <InputField
          name={"changeHP"}
          type="number"
          min={0}
          max={1000000000}
          className="bg-[#fefefe]! border-theme-1! text-[#12181c]! w-17.5 p-1 text-center text-[13px] leading-[1.2]"
          containerClassName="m-0"
          onClick={(e) => {
            e.stopPropagation();
          }}
        />
        <button
          className="gap-1.25 py-1.25 duration-250 box-border inline-flex cursor-pointer items-center justify-center rounded-sm border border-theme-1 bg-transparent px-2.5 font-roboto-condensed text-[8px] font-medium uppercase leading-none tracking-normal text-[#d24040] no-underline transition-all hover:bg-[#fefefe] hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)] focus:bg-[#fefefe] focus:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]"
          onClick={(e) => {
            e.stopPropagation();
            handleChangeHP(getValues("changeHP"), -1);
          }}
        >
          {text.damage}
        </button>
      </div>
      <div className="flex w-full flex-row justify-evenly contain-inline-size">
        <div className="flex flex-row gap-3">
          <div className="sticky flex flex-col items-center">
            <span className="mx-0 mb-1.5 mt-0 h-4 cursor-default font-roboto-condensed text-[13px] font-bold uppercase text-[#75838b]">
              {text.current}
            </span>
            {isEditingCurrentHp ? (
              <InputField
                name="hitPoints.currentHP"
                type="number"
                min={0}
                max={totalHP}
                className="bg-[#fefefe]! border-theme-1! text-[#12181c]! w-12.5 p-1 text-center text-[13px] leading-[1.2]"
                containerClassName="m-0"
                onBlur={(e) => {
                  handleUpdateHP("currentHP", e.currentTarget.value);
                  setIsEditingCurrentHp(false);
                }}
              />
            ) : (
              <button
                className="w-full cursor-pointer border-none bg-none p-0 text-[26px] font-medium leading-[1.2] text-[#12181c]"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditingCurrentHp(true);
                }}
              >
                {characterSheet.hitPoints.currentHP}
              </button>
            )}
          </div>
          <div className="sticky flex flex-col items-center">
            <div className="min-h-3.25 mb-1.5"></div>
            <span className="content-center p-0 text-[26px] font-medium leading-[1.2] text-[#75838b]">
              /
            </span>
          </div>
          <div className="sticky flex flex-col items-center">
            <span
              className="mx-0 mb-1.5 mt-0 h-4 cursor-default font-roboto-condensed text-[13px] font-bold uppercase text-[#75838b]"
              aria-hidden="true"
            >
              {text.max}
            </span>
            <div className="flex items-center gap-1.5 p-0 text-[26px] font-medium leading-[1.2] text-[#12181c]">
              <span className="">{totalHP}</span>
            </div>
          </div>
        </div>
        <div className="sticky flex w-1/4 flex-col items-center">
          <span
            aria-label="Temporary hit points 0, set temporary hit points"
            className="mx-0 mb-1.5 mt-0 h-4 cursor-default font-roboto-condensed text-[13px] font-bold uppercase text-[#75838b]"
          >
            {text.temporary}
          </span>
          {isEditingTempHp ? (
            <InputField
              name="hitPoints.temporaryHP"
              type="number"
              min={0}
              max={500}
              className="bg-[#fefefe]! border-theme-1! text-[#12181c]! w-12.5 p-1 text-center text-[13px] leading-[1.2]"
              containerClassName="m-0"
              onBlur={(e) => {
                handleUpdateHP("temporaryHP", e.currentTarget.value);
                setIsEditingTempHp(false);
              }}
            />
          ) : (
            <button
              className={`w-full cursor-pointer border-none bg-none p-0 text-[26px] font-medium leading-[1.2] ${
                characterSheet.hitPoints.temporaryHP > 0
                  ? "text-[#12181c]"
                  : "text-[#75838b]"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setIsEditingTempHp(true);
              }}
            >
              {characterSheet.hitPoints.temporaryHP > 0
                ? characterSheet.hitPoints.temporaryHP
                : "--"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
