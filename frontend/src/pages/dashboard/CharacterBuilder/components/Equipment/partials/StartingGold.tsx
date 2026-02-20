import CustomSelect from "@/components/Select/CustomSelect";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { useFormContext } from "react-hook-form";
import { CharacterClass } from "~dtos/constants/classes/character-class";

interface Props {
  readonly sectionText: BuilderEquipmentText["startingEquipment"];
  readonly onAddClicked: (amountToAdd: number) => void;
  readonly startingClass?: CharacterClass;
}

export default function StartingGold({
  sectionText,
  onAddClicked,
  startingClass = undefined,
}: Props) {
  const { watch, setValue } = useFormContext();

  const { diceAmount, multiplied } = startingClass?.startingEquipment.gold ?? {
    diceAmount: 0,
    multiplied: false,
  };

  const startingGold = watch("starting-gold");

  const goldToAdd = useMemo(() => {
    const rolMultiplicator = multiplied ? 10 : 1;

    return startingGold ? Number(startingGold) * rolMultiplicator : 0;
  }, [startingGold, multiplied]);

  const maxRoll = diceAmount * 4;
  const optionValues = Array.from(
    { length: maxRoll - diceAmount + 1 },
    (_, i) => i + diceAmount,
  );

  const randomizeGold = () => {
    const value =
      Math.floor(Math.random() * (maxRoll - diceAmount + 1)) + diceAmount;
    setValue("starting-gold", value.toString(), {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return startingClass ? (
    <div className="text-center">
      <div className="my-3.75 mx-0 font-bold">
        {sectionText.classes[startingClass?.type]} - {sectionText.startingGold}:
      </div>
      <div className="mx-0 my-5 flex items-center justify-center">
        <div className="select-none">
          <div
            className="cursor-pointer text-[#1c9aef] no-underline"
            onClick={randomizeGold}
            onKeyDown={(e) => handleKeyboardEvent(e, randomizeGold)}
            tabIndex={0}
            role="button"
          >
            {sectionText.randomize}
          </div>
        </div>
        <CustomSelect
          name={"starting-gold"}
          id={"starting-gold"}
          options={optionValues.map((value) => ({
            value: value.toString(),
            text: value.toString(),
          }))}
          placeholder={`${diceAmount}d4`}
          allowEmpty
          className="max-w-30 mx-2.5"
          value={startingGold}
          hasRequiredValue={false}
        />
        {multiplied && <div> x 10 {sectionText.goldPieces}</div>}
        <div className="pl-1.25">
          = {goldToAdd} {sectionText.goldPieces}
        </div>
      </div>
      <div>
        <button
          className="py-2.25 px-3.75 duration-50 inline-block rounded-[3px] border border-[#96bf6b] bg-[#96bf6b] text-[10px] uppercase text-white transition-all hover:bg-[#96bf6b] hover:text-white hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none"
          onClick={() => onAddClicked(goldToAdd)}
          disabled={goldToAdd === 0}
        >
          <span>{sectionText.addGold}</span>
        </button>
      </div>
    </div>
  ) : (
    <div className="my-5 text-center">{sectionText.noClass}</div>
  );
}
