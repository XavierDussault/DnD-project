import CustomSelect from "@/components/Select/CustomSelect";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { useFormContext } from "react-hook-form";
import {
  CharacterDefenseEntry,
  CharacterDefenses,
} from "~dtos/dto/character-sheet";
import { DefenseType } from "~dtos/enums/defense-type";
import { getDefenseTypesOptions } from "../../utils/constants";
import {
  DEFENSE_OPTIONS,
  getDefenseOptionsForType,
} from "../../utils/defenseOptionUtils";

interface Props {
  readonly defenses: CharacterDefenses;
  readonly text: CharacterSheetText["defenses"];
  readonly onAddDefense: (
    defenseType: DefenseType,
    defense: CharacterDefenseEntry,
  ) => void;
}

export default function NewDefenseSelector({
  defenses,
  text,
  onAddDefense,
}: Props) {
  const { control, setValue, watch } = useFormContext();

  const selectedDefenseType = watch("newDefenseType") as DefenseType | "";
  const selectedDefenseOptionId = watch("newDefenseOptionId") as string;

  const defenseOptions = useMemo(
    () =>
      selectedDefenseType
        ? getDefenseOptionsForType(
            selectedDefenseType,
            text,
            defenses[selectedDefenseType],
          )
        : [],
    [selectedDefenseType, text, defenses],
  );

  const handleDefenseTypeChange = (value: string) => {
    setValue("newDefenseType", value);
    setValue("newDefenseOptionId", "");
  };

  const handleDefenseOptionChange = (optionId: string) => {
    setValue("newDefenseOptionId", optionId);

    if (!selectedDefenseType || optionId === "") {
      return;
    }

    const option = DEFENSE_OPTIONS[selectedDefenseType].find(
      (o) => o.id === optionId,
    );
    if (!option) {
      return;
    }

    option.entries.forEach((entry) => {
      onAddDefense(selectedDefenseType, {
        category: option.category,
        key: entry.key,
        qualifier: entry.qualifier,
        notes: "",
      });
    });
  };

  return (
    <div className="pb-2.5">
      <CustomSelect
        id="newDefenseType"
        options={getDefenseTypesOptions(text.slideover.defenseTypes)}
        name="newDefenseType"
        control={control}
        value={selectedDefenseType}
        onChange={handleDefenseTypeChange}
        placeholder={text.slideover.selectOptions.placeholder(
          text.slideover.selectOptions.placeholdersValues.defaultOption,
        )}
        className="[&>div>button]:py-1"
        allowEmpty
        sortOptions={false}
        hasRequiredValue={false}
      />
      {selectedDefenseType && (
        <CustomSelect
          id="newDefenseOptionId"
          options={defenseOptions}
          name="newDefenseOptionId"
          control={control}
          value={selectedDefenseOptionId}
          onChange={handleDefenseOptionChange}
          placeholder={text.slideover.selectOptions.placeholder(
            text.slideover.selectOptions.placeholdersValues.defaultOption,
          )}
          className="mt-2.5 [&>div>button]:py-1"
          allowEmpty
          hasRequiredValue={false}
        />
      )}
    </div>
  );
}
