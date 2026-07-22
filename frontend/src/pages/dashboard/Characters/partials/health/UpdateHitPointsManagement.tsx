import { InputField } from "@/components/Base/Form/InputField";
import { useFormContext } from "@/hooks/useFormContext";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import { calculateNewHitPoints } from "../../utils/healthUtils";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly totalHP: number;
  readonly text: CharacterSheetText["hitPoints"];
}

interface HpPreview {
  currentHP: number;
  temporaryHP: number;
  rawCurrentHP: number;
}

function computeHpPreview(
  hitPoints: CharacterSheet["hitPoints"],
  hitPointsToAdd: number,
  totalHP: number,
): HpPreview {
  const rawCurrentHP = calculateNewHitPoints(hitPoints, hitPointsToAdd);
  const currentHP = Math.min(Math.max(rawCurrentHP, 0), totalHP);

  let temporaryHP = hitPoints.temporaryHP;
  if (hitPoints.temporaryHP > 0 && hitPointsToAdd < 0) {
    temporaryHP = Math.max(hitPoints.temporaryHP + hitPointsToAdd, 0);
  }

  return { currentHP, temporaryHP, rawCurrentHP };
}

function computeDeathSaveFailures(
  hitPoints: CharacterSheet["hitPoints"],
  rawCurrentHP: number,
  hitPointsToAdd: number,
  totalHP: number,
): number {
  if (rawCurrentHP <= -totalHP) {
    return 3;
  }
  if (hitPoints.currentHP === 0 && hitPointsToAdd < 0) {
    return Math.min(hitPoints.deathSaves.failure + 1, 3);
  }
  if (hitPointsToAdd > 0 && hitPoints.currentHP === 0) {
    return 0;
  }
  return hitPoints.deathSaves.failure;
}

const HP_STEP_BUTTONS = [
  { delta: 1, spritePosition: "0px_0px" },
  { delta: -1, spritePosition: "-17px_0px" },
] as const;

export default function UpdateHitPointsManagement({
  characterSheet,
  totalHP,
  text,
}: Props) {
  const { setValue } = useFormContext();
  const { updateSheet } = useCharacterSheet(characterSheet.id);
  const [hitPointsToAdd, setHitPointsToAdd] = useState(0);

  const {
    currentHP: newHitPoints,
    temporaryHP: newTempHP,
    rawCurrentHP,
  } = useMemo(
    () => computeHpPreview(characterSheet.hitPoints, hitPointsToAdd, totalHP),
    [characterSheet.hitPoints, hitPointsToAdd, totalHP],
  );

  useEffect(() => {
    setValue("healing", Math.max(hitPointsToAdd, 0).toString());
    setValue("damage", Math.max(-hitPointsToAdd, 0).toString());
  }, [hitPointsToAdd, setValue]);

  const handleChangeHP = useCallback((value: string, factor: number) => {
    const parsedValue =
      value && !Number.isNaN(value) ? Number.parseInt(value, 10) : 0;
    setHitPointsToAdd(parsedValue * factor);
  }, []);

  const resetHitPointsToAdd = useCallback(() => setHitPointsToAdd(0), []);

  const handleUpdateSheet = () => {
    const deathSaveFailures = computeDeathSaveFailures(
      characterSheet.hitPoints,
      rawCurrentHP,
      hitPointsToAdd,
      totalHP,
    );

    updateSheet(
      {
        hitPoints: {
          currentHP: newHitPoints,
          temporaryHP: newTempHP,
          deathSaves: {
            success:
              newHitPoints > 0
                ? 0
                : characterSheet.hitPoints.deathSaves.success,
            failure: deathSaveFailures,
          },
        },
      },
      { onSuccess: resetHitPointsToAdd },
    );
  };

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 border-b border-theme-1/60 pb-5">
      <div className="flex flex-row items-center justify-center gap-4">
        <div className="max-w-30 flex flex-col gap-4">
          <div className="px-1.25 w-30 relative mx-auto my-0 rounded-[3px] border border-[#40d250] py-0.5 text-center font-roboto-condensed">
            <span className="cursor-default text-[10px] font-bold uppercase text-[#40d250]">
              {text.healing}
            </span>
            <InputField
              name="healing"
              type="number"
              min={0}
              max={1000000000}
              className="text-[#12181c]! border-none text-center text-[28px] font-normal focus:border-0 focus:ring-0 focus:ring-offset-0"
              containerClassName="m-0"
              onChange={(e) => handleChangeHP(e.target.value, 1)}
            />
          </div>
          <div className="flex flex-row justify-center gap-4">
            <div className="flex flex-col">
              <span className="mb-1.5 h-4 font-roboto-condensed text-[13px] font-bold uppercase text-[#75838b]">
                {text.newHp}
              </span>
              <span
                className={`m-0 text-center font-roboto-condensed text-[28px] ${
                  newHitPoints > characterSheet.hitPoints.currentHP
                    ? "text-[#40d250]"
                    : ""
                } ${
                  newHitPoints < characterSheet.hitPoints.currentHP
                    ? "text-[#d24040]"
                    : ""
                }`}
              >
                {newHitPoints}
              </span>
            </div>
            {characterSheet.hitPoints.temporaryHP !== 0 && (
              <div className="flex flex-col">
                <span className="mb-1.5 h-4 font-roboto-condensed text-[13px] font-bold uppercase text-[#75838b]">
                  {text.newTemp}
                </span>
                <span
                  className={`m-0 text-center font-roboto-condensed text-[28px] ${
                    newTempHP > characterSheet.hitPoints.temporaryHP &&
                    "text-[#40d250]"
                  } ${
                    newTempHP < characterSheet.hitPoints.temporaryHP &&
                    "text-[#d24040]"
                  }`}
                >
                  {characterSheet.hitPoints.temporaryHP}
                </span>
              </div>
            )}
          </div>
          <div className="px-1.25 w-30 relative mx-auto my-0 rounded-[3px] border border-[#d24040] py-0.5 text-center font-roboto-condensed">
            <span className="cursor-default text-[10px] font-bold uppercase text-[#d24040]">
              {text.damage}
            </span>
            <InputField
              name="damage"
              type="number"
              min={0}
              max={1000000000}
              className="text-[#12181c]! border-none text-center text-[28px] font-normal focus:border-0 focus:ring-0 focus:ring-offset-0"
              containerClassName="m-0"
              onChange={(e) => handleChangeHP(e.target.value, -1)}
            />
          </div>
        </div>
        <div className="gap-27 flex flex-col items-center">
          {HP_STEP_BUTTONS.map(({ delta, spritePosition }) => (
            <button
              key={delta}
              className={`p-2.25 gap1.25 before:bg-position-[${spritePosition}] box-border inline-flex cursor-pointer items-center justify-center rounded-sm border border-theme-1 bg-theme-1 font-roboto-condensed text-[9px] font-medium uppercase leading-none tracking-[normal] text-[#f9fafa] no-underline transition-all duration-300 before:block before:size-4 before:bg-plus-minus-white before:bg-cover before:bg-no-repeat before:content-['']`}
              onClick={() => setHitPointsToAdd((prev) => prev + delta)}
            />
          ))}
        </div>
      </div>
      {hitPointsToAdd !== 0 && (
        <div className="flex flex-row justify-center gap-2">
          <button
            className="py-2.25 px-3.75 duration-50 inline-block rounded-sm border border-transparent bg-theme-1 text-[10px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
            onClick={handleUpdateSheet}
          >
            {text.applyChanges}
          </button>
          <button
            className="py-2.25 px-3.75 duration-50 inline-block rounded-sm border border-theme-1 bg-[#fefefe] text-[10px] font-normal uppercase text-theme-1 transition-all hover:shadow-[0_0_2px_color-mix(in_srgb,#c53131,#232b2f_20%)] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
            onClick={resetHitPointsToAdd}
          >
            {text.cancel}
          </button>
        </div>
      )}
    </div>
  );
}
