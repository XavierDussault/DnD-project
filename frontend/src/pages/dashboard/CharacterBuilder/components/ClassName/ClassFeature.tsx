import { useEffect, useState } from "react";
import Paragraph from "../Paragraph";
import clsx from "clsx";
import CustomSelect from "@/components/CustomSelect";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { useFormContext } from "@/hooks/useFormContext";
import { getAvailableOptions } from "./utils";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import {
  Character,
  Choice,
  Choices,
  Proficiencies,
} from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { Feature, OptionGroup } from "~dtos/constants/classes/character-class";

interface Props {
  readonly feature: Feature;
  readonly characterClassName?: ClassName;
  readonly lang: string;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
  readonly character?: Character;
  readonly onSelectionChange?: (
    updateChoiceRequest: UpdateChoiceRequest,
  ) => void;
}

function ClassFeature({
  feature,
  characterClassName,
  lang,
  text,
  optionsGroup = [],
  character = undefined,
  onSelectionChange,
}: Props) {
  const { getValues, control } = useFormContext();
  const [isOpen, setIsOpen] = useState(false);

  const values = getValues();

  const [selectedValues, setSelectedValues] = useState<string[][]>([[]]);

  const initializeFieldsValues = () => {
    const ititialValues = optionsGroup.map((choicesGroup, groupIndex) => {
      const existingValues: string[] = [];
      for (let i = 0; i < choicesGroup.updgrades.times; i += 1) {
        if (values?.choices) {
          existingValues.push(
            values.choices[`${choicesGroup.section}`].find(
              (choice: Choice) =>
                choice &&
                choice.id ===
                  `${optionsGroup[groupIndex]?.type}.${characterClassName}.lv${feature.level}.${i}`,
            )?.value,
          );
        }
      }

      return existingValues;
    });

    setSelectedValues(ititialValues);
  };

  useEffect(() => {
    initializeFieldsValues();
  }, [isOpen]);

  let choicesAmount = 0;
  optionsGroup.forEach((choice) => {
    choicesAmount += choice.updgrades.times;
  });

  const handleSelectChange = (
    value: string,
    groupIndex: number,
    choiceIndex: number,
    section: string,
    type: string,
  ) => {
    const updatedValues = selectedValues.map((group) => [...group]);
    const updatedGroup = updatedValues[groupIndex] ?? [];
    updatedGroup[choiceIndex] = value;

    if (onSelectionChange !== undefined) {
      onSelectionChange({
        id: `${optionsGroup[groupIndex]?.type}.${characterClassName}.lv${feature.level}.${choiceIndex}`,
        section,
        type,
        value,
        level: feature.level,
      });
    }
    setSelectedValues(updatedValues);
  };

  const descriptions =
    lang === "en" ? feature.descriptionEn : feature.descriptionFr;

  return (
    <div>
      <div
        className={clsx([
          "h-[65px] bg-clip-border px-4 relative z-[2] flex cursor-pointer items-center bg-paper-white bg-[length:100%_65px] transition-[background-image] duration-200 hover:bg-old-paper",
          "[&.open]:bg-old-paper [&.open]:duration-100",
          { open: isOpen },
        ])}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center">
            <div className="min-w-0 flex-1">
              <div className="font-roboto text-[15px] font-medium leading-[1.1]">
                {text.feats[feature.name]}
              </div>
              <div className="mt-[3px] flex flex-wrap overflow-hidden text-ellipsis font-roboto text-[11px] leading-none text-[#12181ca3]">
                {choicesAmount > 0 && (
                  <span className="after:px-[5px] after:py-0 after:content-['•'] ">
                    {choicesAmount} {text.choices}
                  </span>
                )}
                <span>
                  {text.level} {feature.level}
                </span>
              </div>
            </div>
          </div>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1792 1792"
          className={`ml-[5px] size-4 cursor-pointer transition-all duration-200 ${
            !isOpen ? "rotate-180" : ""
          }`}
        >
          <path
            fill="#999999"
            d="M109,1138.5l742-741c12.7-12.7,27.7-19,45-19s32.3,6.3,45,19l742,741c12.7,12.7,19,27.8,19,45.5 c0,17.7-6.3,32.8-19,45.5l-166,165c-12.7,12.7-27.7,19-45,19s-32.3-6.3-45-19l-531-531l-531,531c-12.7,12.7-27.7,19-45,19 s-32.3-6.3-45-19l-166-165c-12.7-12.7-19-27.8-19-45.5C90,1166.3,96.3,1151.2,109,1138.5z"
          />
        </svg>
      </div>
      {isOpen && (
        <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
          <div>
            <div>
              {descriptions.paragraphs.map((paragraph, index) => (
                <Paragraph
                  key={`feat-paragraph-${lang}-${index}`}
                  paragraph={paragraph}
                />
              ))}
            </div>
          </div>
          {optionsGroup.map((optionGroup, groupIndex) => {
            const selectedOptionGroup = selectedValues[groupIndex] ?? [];
            return (
              <div key={`${optionGroup.section}-${optionGroup.type}`}>
                {Array(optionGroup.updgrades.times)
                  .fill(null)
                  .map((_, i) => {
                    const id = `choices.${optionGroup.section}.[${i}]`;
                    const selectedOption = optionGroup.options.find(
                      (option) => selectedOptionGroup[i] === option.value,
                    );

                    const isDescribed =
                      selectedOption && "descriptionEn" in selectedOption;
                    const optionDescription = isDescribed
                      ? lang === "en"
                        ? selectedOption.descriptionEn
                        : selectedOption.descriptionFr
                      : undefined;

                    return (
                      <div key={`${optionGroup.section}[${i}]`}>
                        <CustomSelect
                          control={control}
                          placeholder={text.placeholder(
                            text.placeholdersValues[
                              optionGroup.type as keyof ClassModalText["features"]["placeholdersValues"]
                            ],
                          )}
                          name={id}
                          id={id}
                          options={getAvailableOptions(
                            optionGroup,
                            character?.choices,
                            selectedOptionGroup[i],
                            character?.proficiencies,
                          )}
                          className="mt-2.5"
                          allowEmpty
                          value={selectedOptionGroup[i]}
                          onChange={(value) =>
                            handleSelectChange(
                              value,
                              groupIndex,
                              i,
                              optionGroup.section,
                              optionGroup.type,
                            )
                          }
                        />
                        {optionDescription && (
                          <div className="mt-3.5">
                            {optionDescription?.paragraphs.map(
                              (paragraph, index) => (
                                <Paragraph
                                  key={`feat-paragraph-${lang}${index}`}
                                  paragraph={paragraph}
                                />
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
export default ClassFeature;
