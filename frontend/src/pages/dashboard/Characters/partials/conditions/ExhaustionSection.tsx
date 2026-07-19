import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { useState } from "react";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import ConditionIcon from "../ConditionIcon";
import CharacterConditionBody from "./CharacterConditionBody";
import CharacterConditionHeader from "./CharacterConditionHeader";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["conditions"];
  readonly updateCondition: (value: number) => void;
}

export default function ExhaustionSection({
  characterSheet,
  text,
  updateCondition,
}: Props) {
  const [isExhaustionOpen, setIsExhaustionOpen] = useState(false);
  const exhaustionLevel = characterSheet.conditions.exhaustionLevel;

  return (
    <div className="mt-2.5 border-t border-theme-1/60">
      <div>
        <div>
          <CharacterConditionHeader
            icon={<ConditionIcon condition="exhaustion" className="size-5" />}
            label={text.exhaustion}
            isOpen={isExhaustionOpen}
            setIsOpen={setIsExhaustionOpen}
            isActive
            footer={
              <div className="mb-3 flex justify-center">
                <div className="flex gap-1 overflow-hidden rounded-xl">
                  {[0, 1, 2, 3, 4, 5, 6].map((level) => (
                    <button
                      key={level}
                      className={clsx([
                        "cursor-pointer bg-[#f9fafa] px-3 py-0.5 text-center font-bold text-[#75838b] hover:bg-[#525c63] hover:text-white",
                        level > 0 &&
                          level === exhaustionLevel &&
                          "bg-[#C53131]! text-white! hover:hover:bg-[color-mix(in_srgb,#C53131,#000_10%)]!",
                        level < exhaustionLevel &&
                          "bg-[color-mix(in_srgb,#C53131,#fff_40%)]! text-white! hover:bg-[color-mix(in_srgb,#C53131,#fff_20%)]!",
                      ])}
                      aria-disabled={level > exhaustionLevel}
                      onClick={(e) => {
                        e.stopPropagation();
                        updateCondition(level);
                      }}
                    >
                      {level === 0 ? "---" : level}
                    </button>
                  ))}
                </div>
              </div>
            }
          >
            <div className="font-bold">
              {`${text.level} ${
                exhaustionLevel === 0 ? "--" : exhaustionLevel
              }`}
            </div>
          </CharacterConditionHeader>
          <CharacterConditionBody isOpen={isExhaustionOpen}>
            <div>
              <p>{text.exhaustionDescription.cause}</p>
              <p>{text.exhaustionDescription.additionalEffects}</p>
              <p>{text.exhaustionDescription.stackingEffects}</p>
              <p>{text.exhaustionDescription.recovery}</p>
              <p>{text.exhaustionDescription.longRest}</p>
            </div>
            <div className="ct-condition-levels-table">
              <table className="my-5 w-full border-collapse border-spacing-0 border border-[#edeae8]">
                <thead>
                  <tr>
                    <th className="py-1.25 border border-b-[3px] border-[#edeae8] border-b-[#d0cac5] bg-white px-2.5 text-center font-roboto-condensed text-sm font-bold leading-[1.3]">
                      {text.exhaustionDescription.table.applied}
                    </th>
                    <th className="py-1.25 border border-b-[3px] border-[#edeae8] border-b-[#d0cac5] bg-white px-2.5 text-center font-roboto-condensed text-sm font-bold leading-[1.3]">
                      {text.exhaustionDescription.table.level}
                    </th>
                    <th className="py-1.25 border border-b-[3px] border-[#edeae8] border-b-[#d0cac5] bg-white px-2.5 text-center font-roboto-condensed text-sm font-bold leading-[1.3]">
                      {text.exhaustionDescription.table.effect}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5, 6].map((level, index) => {
                    const checked = index < exhaustionLevel;
                    const lastCheckedIndex = level === exhaustionLevel;
                    return (
                      <tr className="odd:[&_td]:bg-[#faf8f7]" key={level}>
                        <td className="py-1.25 cursor-pointer border border-[#edeae8] px-2.5 text-center align-middle">
                          <div className="flex flex-wrap justify-center">
                            <div
                              role="checkbox"
                              aria-checked={checked}
                              aria-label="use"
                              onClick={() =>
                                updateCondition(
                                  level === exhaustionLevel ? level - 1 : level,
                                )
                              }
                              tabIndex={0}
                              onKeyDown={(e) =>
                                handleKeyboardEvent(e, () =>
                                  updateCondition(
                                    level === exhaustionLevel
                                      ? level - 1
                                      : level,
                                  ),
                                )
                              }
                              className={clsx([
                                "m-0.5 size-5 min-w-5 cursor-pointer border border-[#d8d8d8] bg-white",
                                checked &&
                                  "before:mt-0.75 before:mx-auto before:mb-0 before:block before:size-3 before:bg-[#c5313167]",
                                lastCheckedIndex &&
                                  "before:mt-0.75 before:bg-theme-1! before:mx-auto before:mb-0 before:block before:size-3",
                              ])}
                            ></div>
                          </div>
                        </td>
                        <td className="py-1.25 border border-[#edeae8] px-2.5 text-center align-middle">
                          {level}
                        </td>
                        <td className="py-1.25 border border-[#edeae8] px-2.5 text-left align-middle">
                          {
                            text.exhaustionDescription.table[
                              level as keyof typeof text.exhaustionDescription.table
                            ]
                          }
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {exhaustionLevel > 0 && (
                <div className="flex items-center justify-center">
                  <div>
                    <button
                      className="duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-[3px] border border-theme-1 font-roboto text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]"
                      onClick={() => updateCondition(0)}
                    >
                      <span className="ct-button__content">
                        {text.exhaustionDescription.removeAllExhaustion}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </CharacterConditionBody>
        </div>
      </div>
    </div>
  );
}
