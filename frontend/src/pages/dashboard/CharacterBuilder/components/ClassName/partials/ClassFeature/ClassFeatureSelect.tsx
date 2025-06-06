import CustomSelect from "@/components/Select/CustomSelect";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { useFormContext } from "react-hook-form";
import { OptionGroup } from "~dtos/constants/classes/character-class";
import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { getAvailableOptions } from "../../utils/classOptionsUtils";
import OptionDescription from "./OptionDescription";

interface Props {
  readonly characterClassName?: ClassName;
  readonly featureName: string;
  readonly lang: string;
  readonly text: ClassModalText["features"];
  readonly optionGroup: OptionGroup;
  readonly choiceIndex: string;
  readonly character?: Character;
  readonly onSelectionChange?: (
    updateChoiceRequest: UpdateChoiceRequest,
  ) => void;
}

export default function ClassFeatureSelect({
  characterClassName = undefined,
  featureName,
  lang,
  text,
  optionGroup,
  choiceIndex,
  character = undefined,
  onSelectionChange = undefined,
}: Props) {
  const { getValues, control } = useFormContext<Character>();
  const values = getValues().choices.classSelection;

  const id = `${optionGroup?.type}.${characterClassName}.${featureName}.lv${optionGroup.updgrades.level}.${choiceIndex}`;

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
  let description;
  if (isDescribed) {
    description =
      lang === "en"
        ? selectedOption.descriptionEn
        : selectedOption.descriptionFr;
  }

  const optionDescription = isDescribed ? description : undefined;

  const placeholdersValues =
    optionGroup.type in text.placeholdersValues
      ? optionGroup.type
      : "defaultOption";

  return (
    character && (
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
            character,
            character?.choices,
            currentValue,
          )}
          className="mt-2.5"
          allowEmpty
          value={currentValue}
          onChange={(newValue) =>
            handleSelectChange(newValue, optionGroup.section, optionGroup.type)
          }
        />
        {optionDescription && (
          <OptionDescription
            lang={lang}
            description={optionDescription}
            detailText={text.details}
          />
        )}
      </div>
    )
  );
}
