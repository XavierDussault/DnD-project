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

  return (
    <div className="px-1.25 h-29.5 mt-2.5 flex w-1/3 flex-col justify-end py-0 text-center md:w-1/6">
      <div
        className={`flex items-center justify-between text-[25px] font-bold ${
          topSum === 0 ? "text-[#75838b]" : "text-black"
        }`}
      >
        <span className="m-y-2.5 flex-1 items-center leading-normal ">
          {topSum === 0 ? "--" : topSum}
        </span>
      </div>

      <div className="max-w-25 mx-auto mb-1.5 mt-0 flex flex-wrap items-center justify-center text-xs font-medium">
        {dice.map((die, i) => {
          const key = `die.${i}`;
          return <Die die={die} isLast={i === dice.length - 1} key={key} />;
        })}
      </div>

      {topSum === 0 ? (
        <button
          className="px-3.75 duration-50 inline-block w-full rounded-[3px] border-2 border-transparent bg-[#96bf6b] py-2.5 font-roboto-condensed text-[10px] uppercase leading-none text-white transition-all active:bg-[#7dac4b] active:shadow-[inset_0_0_10px_2px_#7dac4b]"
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
