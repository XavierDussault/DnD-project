import CustomSelect from "@/components/Select/CustomSelect";
import { useFormContext } from "@/hooks/useFormContext";
import FormsText from "@/locales/interfaces/FormsText";
import { Character } from "~dtos/dto/character-dto";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { OptionGroup } from "~dtos/types/options.type";
import useCharacterEquippedItems from "../../Characters/hooks/useCharacterEquippedItems";
import { getAvailableOptions } from "../builder.utils";
import OptionDescription from "./ClassName/partials/ClassFeature/OptionDescription";

interface Props {
  readonly id: string;
  readonly lang: string;
  readonly label?: string;
  readonly text: FormsText;
  readonly optionGroup: OptionGroup;
  readonly character: Character;
  readonly onSelectionChange?: (
    updateChoiceRequest: UpdateChoiceRequest,
  ) => void;
  readonly compactDisplay?: boolean;
  readonly sortOptions?: boolean;
}

export default function OptionSelect({
  id,
  lang,
  label,
  text,
  optionGroup,
  character,
  onSelectionChange = undefined,
  compactDisplay = false,
  sortOptions = true,
}: Props) {
  const { equippedItems } = useCharacterEquippedItems(character);
  const { getValues, control } = useFormContext<Character>();
  const values = [
    getValues().choices.classSelection,
    getValues().choices.background,
    getValues().choices.species,
    getValues().choices.abilityScores,
  ].flat();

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
      const chosenOption = optionGroup.options.find(
        (option) => option.value === newValue,
      );

      onSelectionChange({
        id,
        section,
        type,
        value: newValue,
        level: optionGroup.upgrades.level ?? null,
        className: chosenOption?.className,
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

  const spellName =
    selectedOption && "spellName" in selectedOption
      ? selectedOption.spellName
      : undefined;

  const placeholdersValues =
    optionGroup.type in text.placeholdersValues
      ? optionGroup.type
      : "defaultOption";

  return character ? (
    <div>
      <CustomSelect
        label={label}
        control={control}
        placeholder={
          compactDisplay
            ? "--"
            : text.placeholder(
                text.placeholdersValues[
                  placeholdersValues as keyof FormsText["placeholdersValues"]
                ],
              )
        }
        name={id}
        id={id}
        options={getAvailableOptions(
          optionGroup,
          character,
          id,
          equippedItems,
          currentValue,
        )}
        sortOptions={sortOptions}
        className="mt-2.5"
        allowEmpty
        value={currentValue}
        onChange={(newValue) =>
          handleSelectChange(newValue, optionGroup.section, optionGroup.type)
        }
      />
      {(optionDescription ?? spellName) && (
        <OptionDescription
          lang={lang}
          description={optionDescription}
          spellName={spellName}
          detailText={text.details}
        />
      )}
    </div>
  ) : (
    <></>
  );
}
