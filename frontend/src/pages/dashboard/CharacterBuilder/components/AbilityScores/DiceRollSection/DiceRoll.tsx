import { Ability } from "~dtos/enums/ability";
import OptionSelect from "../../OptionSelect";
import { DiceRollSectionBodyProps } from "./DiceRollSection";
import Die from "./Die";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { calculateTopThreeSum } from "~dtos/utils/abilityUtils";

interface Props extends DiceRollSectionBodyProps {
  readonly id: string;
  readonly dice?: number[];
  readonly onRoll: () => void;
  readonly onSelectChange: (value: UpdateChoiceRequest) => void;
}

export default function DiceRoll({
  id,
  dice = [],
  onRoll,
  onSelectChange,
  character,
  text,
  lang,
}: Props) {
  const topSum = calculateTopThreeSum(dice);
  // TODO OptionSelect id

  return (
    <div className="flex flex-col mt-2.5 w-1/3 px-[5px] py-0 h-[7.375rem] justify-end text-center md:w-1/6">
      <div
        className={`items-center flex text-[25px] font-bold justify-between ${
          topSum !== 0 ? "text-black" : "text-[#75838b]"
        }`}
      >
        <span className="flex-1 leading-normal m-y-2.5 items-center ">
          {topSum !== 0 ? topSum : "--"}
        </span>
      </div>

      <div className="items-center flex justify-center flex-wrap text-xs font-medium mt-0 mx-auto mb-1.5 max-w-[100px]">
        {dice.map((die, i) => {
          const key = `die.${i}`;
          return <Die die={die} isLast={i === dice.length - 1} key={key} />;
        })}
      </div>

      {topSum === 0 ? (
        <button
          className="inline-block w-full rounded-[3px] border-2 border-transparent bg-[#96bf6b] px-[15px] py-2.5 font-roboto-condensed text-[10px] uppercase leading-none text-white transition-all duration-[50ms] active:bg-[#7dac4b] active:shadow-[inset_0_0_10px_2px_#7dac4b]"
          type="button"
          onClick={onRoll}
        >
          <span>{text.body.roll}</span>
        </button>
      ) : (
        <OptionSelect
          id={id}
          lang={lang}
          text={text.form}
          optionGroup={{
            isInfinite: false,
            type: "abilities",
            section: "abilityScores",
            options: Object.values(Ability).map((ability) => ({
              text: text.abilities[ability].substring(0, 3).toUpperCase(),
              value: ability,
            })),
            upgrades: { times: 1 },
          }}
          character={character}
          onSelectionChange={onSelectChange}
          compactDisplay
        />
      )}
    </div>
  );
}
