import { InputField } from "@/components/Base/Form/InputField";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import useCharacterSheet from "../../hooks/useCharacterSheet";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly totalHP: number;
  readonly maxHP: number;
  readonly text: CharacterSheetText["hitPoints"];
}

export default function CurrentHitPointsManagement({
  character,
  characterSheet,
  totalHP,
  maxHP,
  text,
}: Props) {
  const { updateSheet } = useCharacterSheet(characterSheet.id);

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

  const { hpModifier, overrideHp } = character.healthPoints;

  return (
    <div className="flex w-full flex-row justify-evenly border-b border-theme-1/60 pb-5 first-of-type:mt-2.5">
      <div className="flex flex-row gap-3">
        <div className="sticky flex flex-col items-center">
          <span className="mb-1.5 font-roboto-condensed text-[13px] font-bold uppercase leading-none text-[#75838b]">
            {text.current}
          </span>
          <InputField
            name="hitPoints.currentHP"
            type="number"
            min={0}
            max={totalHP}
            className="border-theme-1! p-0 text-center text-2xl"
            containerClassName="m-0"
            onBlur={(e) => {
              handleUpdateHP("currentHP", e.currentTarget.value);
            }}
          />
        </div>
        <div className="sticky flex flex-col items-center">
          <div className="min-h-3.25 mb-1.5"></div>
          <span className="content-center p-0 text-[26px] font-medium leading-[1.2] text-[#75838b]">
            /
          </span>
        </div>
        <div className="sticky flex flex-col items-center">
          <span className="mb-1.5 font-roboto-condensed text-[13px] font-bold uppercase leading-none text-[#75838b]">
            {text.max}
          </span>
          <div className="flex items-center gap-1.5 p-0 text-[26px] font-medium leading-[1.2] text-[#12181c]">
            {hpModifier || overrideHp ? (
              <>
                <span
                  className={
                    totalHP > maxHP ? "text-[#40d250]" : "text-[#d24040]"
                  }
                >
                  {totalHP}
                </span>
                <span className="text-[17px] font-normal">{`(${
                  hpModifier ? maxHP - hpModifier : maxHP
                })`}</span>
              </>
            ) : (
              <span>{maxHP}</span>
            )}
          </div>
        </div>
      </div>
      <div className="sticky flex w-1/4 flex-col items-center">
        <span className="mb-1.5 font-roboto-condensed text-[13px] font-bold uppercase leading-none text-[#75838b]">
          {text.temporary}
        </span>
        <InputField
          name="hitPoints.temporaryHP"
          type="number"
          min={0}
          max={500}
          containerClassName="m-0"
          className="border-theme-1! p-0 text-center text-2xl"
          onBlur={(e) => {
            handleUpdateHP("temporaryHP", e.currentTarget.value);
          }}
        />
      </div>
    </div>
  );
}
