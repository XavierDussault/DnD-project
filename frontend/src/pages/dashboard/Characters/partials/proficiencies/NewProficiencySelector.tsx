import CustomSelect from "@/components/Select/CustomSelect";
import { useFormContext } from "@/hooks/useFormContext";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { WeaponGroupName } from "~dtos/enums/equipment/weapon-classification";
import { LanguageName } from "~dtos/enums/languages/language-name";
import { Option, SectionedOptions } from "~dtos/types/options.type";

type ProficiencySection = keyof CharacterSheet["proficiencies"];

const getTypedOptions = <T extends string>(
  values: readonly T[],
  labels: Partial<Record<T, string>>,
): Option[] =>
  values.map((value) => ({
    value,
    text: labels[value] ?? value,
  }));

const getCustomProficiencyName = (
  section: "tools" | "languages",
  text: CharacterSheetText["proficiencies"],
  index: number,
) => {
  const suffix = index + 1;

  if (section === "tools") {
    return text.slideover.customTool(suffix);
  }

  return text.slideover.customLanguage(suffix);
};

interface Props {
  readonly proficiencies: CharacterSheet["proficiencies"];
  readonly text: CharacterSheetText["proficiencies"];
  readonly onAddProficiency: <T extends ProficiencySection>(
    section: T,
    proficiency: CharacterSheet["proficiencies"][T][number],
  ) => void;
}

export default function NewProficiencySelector({
  proficiencies,
  text,
  onAddProficiency,
}: Props) {
  const { control, getValues, setValue, watch } = useFormContext();

  const selectedProficiencyType = watch("newProficiencyType") as string;

  const proficiencyOptionsByType = useMemo(
    () =>
      ({
        armor: getTypedOptions(
          Object.values(ArmorCategoryName),
          text.armorCategories,
        ),
        weapons: getTypedOptions(
          Object.values(WeaponGroupName),
          text.weaponNames,
        ),
        tools: getTypedOptions(Object.values(ToolName), text.toolNames),
        languages: getTypedOptions(
          Object.values(LanguageName),
          text.languageNames,
        ),
      }) satisfies Record<ProficiencySection, Option[]>,
    [text],
  );

  const newProficienciesOptions: SectionedOptions[] = [
    {
      section: text.slideover.existing,
      options: [
        { text: text.armor, value: "armor" },
        { text: text.weapons, value: "weapons" },
        { text: text.tools, value: "tools" },
        { text: text.languages, value: "languages" },
      ],
    },
    {
      section: text.slideover.custom,
      options: [
        { text: text.tools, value: "custom-tools" },
        { text: text.languages, value: "custom-languages" },
      ],
    },
  ];

  const getNewProficiencySectionLabel = (section: string) => {
    if (section === "existing") {
      return text.slideover.existing;
    }

    if (section === "custom") {
      return text.slideover.custom;
    }

    return section;
  };

  const handleNewProficiencyTypeChange = (value: string) => {
    setValue("newProficiencyType", value);

    if (value.includes("custom")) {
      const type = value.split("-")[1] as "tools" | "languages";
      const currentCount = proficiencies[type].length;

      onAddProficiency(type, {
        name: getCustomProficiencyName(type, text, currentCount),
        notes: "",
      });

      return;
    }

    if (value !== "") {
      setValue("newProficiencyName", "");
    }
  };

  const handleNewProficiencyNameChange = (value: string) => {
    if (!selectedProficiencyType || value === "") {
      return;
    }

    switch (selectedProficiencyType as ProficiencySection) {
      case "armor":
        onAddProficiency("armor", {
          name: value as ArmorCategoryName,
          notes: "",
        });
        return;
      case "weapons":
        onAddProficiency("weapons", {
          name: value as WeaponGroupName,
          notes: "",
        });
        return;
      case "tools":
        onAddProficiency("tools", { name: value as ToolName, notes: "" });
        return;
      case "languages":
        onAddProficiency("languages", {
          name: value as LanguageName,
          notes: "",
        });
        return;
      default:
        return;
    }
  };

  return (
    <>
      <CustomSelect
        id="newProficiencyType"
        options={newProficienciesOptions}
        name="newProficiencyType"
        control={control}
        value={selectedProficiencyType}
        onChange={handleNewProficiencyTypeChange}
        getSectionLabel={getNewProficiencySectionLabel}
        placeholder={text.slideover.selectOptions.placeholder(
          text.slideover.selectOptions.placeholdersValues.defaultOption,
        )}
        className="[&>div>button]:py-1"
        allowEmpty
        hasRequiredValue={false}
      />
      {selectedProficiencyType &&
        !selectedProficiencyType.startsWith("custom") && (
          <CustomSelect
            id="newProficiencyName"
            options={
              proficiencyOptionsByType[
                selectedProficiencyType as ProficiencySection
              ]
            }
            name="newProficiencyName"
            control={control}
            value={getValues("newProficiencyName")}
            onChange={handleNewProficiencyNameChange}
            placeholder={text.slideover.selectOptions.placeholder(
              text.slideover.selectOptions.placeholdersValues.defaultOption,
            )}
            className="mt-2.5 [&>div>button]:py-1"
            allowEmpty
            hasRequiredValue={false}
            sortOptions={false}
          />
        )}
    </>
  );
}
