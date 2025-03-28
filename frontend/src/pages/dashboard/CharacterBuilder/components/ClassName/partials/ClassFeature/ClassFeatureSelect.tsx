import CustomSelect from "@/components/CustomSelect";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { useFormContext } from "react-hook-form";
import { Feature, OptionGroup } from "~dtos/constants/classes/character-class";
import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import Paragraph from "../../../Paragraph";
import { getAvailableOptions } from "../../utils/utils";
import { useState } from "react";
import Lucide from "@/components/Base/Lucide";

interface Props {
  readonly characterClassName?: ClassName;
  readonly lang: string;
  readonly text: ClassModalText["features"];
  readonly optionGroup: OptionGroup;
  readonly choiceIndex: number;
  readonly character?: Character;
  readonly onSelectionChange?: (
    updateChoiceRequest: UpdateChoiceRequest,
  ) => void;
}

function ClassFeatureSelect({
  characterClassName = undefined,
  lang,
  text,
  optionGroup,
  choiceIndex,
  character = undefined,
  onSelectionChange = undefined,
}: Props) {
  const { getValues, control } = useFormContext<Character>();
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);
  const values = getValues().choices.classSelection;

  const id = `${optionGroup?.type}.${characterClassName}.lv${optionGroup.updgrades.level}.${choiceIndex}`;

  const currentValue = values.find((choice) => choice.id === id)?.value;

  const selectedOption = optionGroup.options.find(
    (option) => currentValue === option.value,
  );

  const handleSelectChange = (
    newValue: string,
    section: string,
    type: string,
  ) => {
    if (onSelectionChange !== undefined) {
      onSelectionChange({
        id,
        section,
        type,
        value: newValue,
        level: optionGroup.updgrades.level,
      });
    }
  };

  const isDescribed = selectedOption && "descriptionEn" in selectedOption;
  const optionDescription = isDescribed
    ? lang === "en"
      ? selectedOption.descriptionEn
      : selectedOption.descriptionFr
    : undefined;

  const placeholdersValues =
    optionGroup.type in text.placeholdersValues
      ? optionGroup.type
      : "defaultOption";

  return (
    <div>
      <CustomSelect
        control={control}
        placeholder={text.placeholder(
          text.placeholdersValues[
            placeholdersValues as keyof ClassModalText["features"]["placeholdersValues"]
          ],
        )}
        name={id}
        id={id}
        options={getAvailableOptions(
          optionGroup,
          character?.choices,
          currentValue,
          character?.proficiencies,
        )}
        className="mt-2.5"
        allowEmpty
        value={currentValue}
        onChange={(newValue) =>
          handleSelectChange(newValue, optionGroup.section, optionGroup.type)
        }
      />
      {optionDescription && (
        <div className="mt-3.5">
          {optionGroup.type === "spell" && (
            <div
              className="bg-transparent p-0 items-center cursor-pointer flex mb-3.5"
              onClick={() => setIsDescriptionOpen(!isDescriptionOpen)}
            >
              <div className="items-center flex flex-1 min-w-0">
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] leading-[1.1] font-bold flex flex-1 items-center">
                    {text.spellDetails}
                  </div>
                </div>
              </div>
              <div className="items-center cursor-pointer flex size-[18px] mx-2 min-w-[18px]">
                <span
                  className={`transition-transform duration-200 ${
                    isDescriptionOpen ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <Lucide icon="ChevronDown" />
                </span>
              </div>
            </div>
          )}

          {optionGroup.type !== "spell" ||
            (optionGroup.type === "spell" &&
              isDescriptionOpen &&
              optionDescription?.paragraphs.map((paragraph, index) => (
                <Paragraph
                  key={`feat-paragraph-${lang}${index}`}
                  paragraph={paragraph}
                />
              )))}
        </div>
      )}
    </div>
  );
}
export default ClassFeatureSelect;
