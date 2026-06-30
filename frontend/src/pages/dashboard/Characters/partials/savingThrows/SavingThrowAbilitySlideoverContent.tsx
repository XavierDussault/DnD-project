import { InputField } from "@/components/Base/Form/InputField";
import CustomSelect from "@/components/Select/CustomSelect";
import { useFormContext } from "@/hooks/useFormContext";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import clsx from "clsx";
import { CharacterSheet, OverrideSavingThrow } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import { getProficiencyLevelsOptions } from "../../utils/constants";
import CustomizableSection from "../slideover/CustomizableSection";

type UpdateFieldMap = {
  overrideScore: "score" | "notes";
  magicBonus: "score" | "notes";
  additionalBonus: "score" | "notes";
  proficiencyLevel: "level" | "notes";
};

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["savingThrows"];
  readonly ability: Ability;
}

export default function SavingThrowAbilitySlideoverContent({
  characterSheet,
  text,
  ability,
}: Props) {
  const { control, getValues } = useFormContext();

  const { updateSheet } = useCharacterSheet(characterSheet.id);

  const updateCharacterSheet = <T extends keyof OverrideSavingThrow>(
    section: T,
    field: UpdateFieldMap[T],
    value: string,
  ) => {
    const numericValue = Number.parseInt(value, 10);
    let parsedValue: string | number | null;
    if (field === "score") {
      parsedValue = Number.isNaN(numericValue) ? null : numericValue;
    } else {
      parsedValue = value.trim() === "" ? null : value.trim();
    }

    if (
      parsedValue !==
      characterSheet.savingThrows[ability][section][
        field as keyof (typeof characterSheet.savingThrows)[typeof ability][T]
      ]
    ) {
      updateSheet({
        savingThrows: {
          [ability]: {
            [section]: {
              [field]: parsedValue,
            },
          },
        },
      });
    }
  };

  return (
    <>
      <CustomizableSection title={text.slideover.customizationTitle}>
        <div className="mt-1.25 mb-2.5 border border-[#eaeaea] bg-[#f9f9f9] p-2.5">
          <div className="flex flex-col gap-2">
            {(["overrideScore", "magicBonus", "additionalBonus"] as const).map(
              (key) => (
                <div className="flex flex-wrap" key={key}>
                  <div className="mb-0.5 w-full text-[11px] font-bold">
                    {text.slideover.form[key]}
                  </div>
                  <div className="flex-1">
                    <InputField
                      name={`savingThrows.${ability}.${key}.score`}
                      type="number"
                      className="px-2.5 py-1.5"
                      containerClassName="m-0"
                      onBlur={(e) =>
                        updateCharacterSheet(
                          key,
                          "score",
                          e.currentTarget.value,
                        )
                      }
                      min={0}
                      max={50}
                      step={1}
                    />
                  </div>
                  <div className="flex-2 pl-1.25">
                    <InputField
                      name={`savingThrows.${ability}.${key}.notes`}
                      placeholder={text.slideover.form.sourcePlaceholder}
                      className="py-1.5"
                      containerClassName="m-0"
                      onBlur={(e) =>
                        updateCharacterSheet(
                          key,
                          "notes",
                          e.currentTarget.value,
                        )
                      }
                    />
                  </div>
                </div>
              ),
            )}
            <div className="flex flex-wrap">
              <div className="mb-0.5 w-full text-[11px] font-bold">
                {text.slideover.form["proficiencyLevel"]}
              </div>
              <div className="flex-1">
                <CustomSelect
                  id={`savingThrows.${ability}.proficiencyLevel.level`}
                  options={getProficiencyLevelsOptions(text.proficiencyLevels)}
                  name={`savingThrows.${ability}.proficiencyLevel.level`}
                  control={control}
                  value={getValues(
                    `savingThrows.${ability}.proficiencyLevel.level`,
                  )}
                  onChange={(proficiencyLevel) =>
                    updateCharacterSheet(
                      "proficiencyLevel",
                      "level",
                      proficiencyLevel,
                    )
                  }
                  placeholder={text.slideover.selectOptions.placeholder(
                    text.slideover.selectOptions.placeholdersValues[
                      "defaultOption"
                    ],
                  )}
                  className={clsx([
                    "w-30 p-0 [&>div>button]:px-0.5 [&>div>button]:py-1",
                  ])}
                  allowEmpty
                  hasRequiredValue={false}
                  sortOptions={false}
                />
              </div>
              <div className="flex-2 pl-1.25">
                <InputField
                  name={`savingThrows.${ability}.proficiencyLevel.notes`}
                  placeholder={text.slideover.form.sourcePlaceholder}
                  className="py-1.5"
                  containerClassName="m-0"
                  onBlur={(e) =>
                    updateCharacterSheet(
                      "proficiencyLevel",
                      "notes",
                      e.currentTarget.value,
                    )
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </CustomizableSection>
      <div className="mt-2.5">
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.description}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.howToRoll}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.modifiers}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.proficiencies}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.difficultyClass}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.resultOutcome}</p>
      </div>
    </>
  );
}
