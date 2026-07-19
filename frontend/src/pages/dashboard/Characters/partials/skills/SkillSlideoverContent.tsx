import { InputField } from "@/components/Base/Form/InputField";
import CustomSelect from "@/components/Select/CustomSelect";
import { useFormContext } from "@/hooks/useFormContext";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import clsx from "clsx";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet, OverrideSkill } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import useSkillAdvantageDisadvantage from "../../hooks/useSkillAdvantageDisadvantage";
import {
  getAbilitiesOption,
  getProficiencyLevelsOptions,
} from "../../utils/constants";
import CustomizableSection from "../slideover/CustomizableSection";
import SkillClassFeatureModifier from "./SkillClassFeatureModifier";
import SkillConditionModifier from "./SkillConditionModifier";
import SkillEquipmentModifier from "./SkillEquipmentModifier";
import SkillFeatModifier from "./SkillFeatModifier";

type UpdateFieldMap = {
  overrideScore: "score" | "notes";
  magicBonus: "score" | "notes";
  additionalBonus: "score" | "notes";
  proficiencyLevel: "level" | "notes";
  statOverride: "ability" | "notes";
};

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["skills"];
  readonly skill: Skill;
  readonly lang: string;
}

export default function SkillSlideoverContent({
  character,
  characterSheet,
  equippedItems,
  text,
  skill,
  lang,
}: Props) {
  const { control, getValues } = useFormContext();

  const { updateSheet } = useCharacterSheet(characterSheet.id);

  const {
    advantageItems,
    disadvantageItems,
    advantageClassFeatures,
    advantageFeats,
    hasConditionDisadvantage,
  } = useSkillAdvantageDisadvantage(
    character,
    characterSheet,
    equippedItems,
    skill,
  );

  const skillName = skill.name;

  const updateCharacterSheet = <T extends keyof OverrideSkill>(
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
      characterSheet.skills[skillName][section][
        field as keyof (typeof characterSheet.skills)[typeof skill.name][T]
      ]
    ) {
      updateSheet({
        skills: {
          [skill.name]: {
            [section]: {
              [field]: parsedValue,
            },
          },
        },
      });
    }
  };

  const hasModifierSection =
    advantageClassFeatures.length > 0 ||
    advantageFeats.length > 0 ||
    advantageItems.length > 0 ||
    disadvantageItems.length > 0 ||
    hasConditionDisadvantage;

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
                      name={`skills.${skillName}.${key}.score`}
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
                      name={`skills.${skillName}.${key}.notes`}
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
                  id={`skills.${skillName}.proficiencyLevel.level`}
                  options={getProficiencyLevelsOptions(text.proficiencyLevels)}
                  name={`skills.${skillName}.proficiencyLevel.level`}
                  control={control}
                  value={getValues(
                    `skills.${skillName}.proficiencyLevel.level`,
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
                  name={`skills.${skillName}.proficiencyLevel.notes`}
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
            <div className="flex flex-wrap">
              <div className="mb-0.5 w-full text-[11px] font-bold">
                {text.slideover.form["statOverride"]}
              </div>
              <div className="flex-1">
                <CustomSelect
                  id={`skills.${skillName}.statOverride.ability`}
                  options={getAbilitiesOption(text.abilities)}
                  name={`skills.${skillName}.statOverride.ability`}
                  control={control}
                  value={getValues(`skills.${skillName}.statOverride.ability`)}
                  onChange={(ability) =>
                    updateCharacterSheet("statOverride", "ability", ability)
                  }
                  placeholder={text.slideover.selectOptions.placeholder(
                    text.slideover.selectOptions.placeholdersValues["skills"],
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
                  name={`skills.${skillName}.statOverride.notes`}
                  placeholder={text.slideover.form.sourcePlaceholder}
                  className="py-1.5"
                  containerClassName="m-0"
                  onBlur={(e) =>
                    updateCharacterSheet(
                      "statOverride",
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
      {hasModifierSection && (
        <div className="gap-y-1.25 my-2.5 flex flex-col border-b border-theme-1/60 pb-2.5">
          <SkillClassFeatureModifier
            classFeatures={advantageClassFeatures}
            skill={skill}
            lang={lang}
            classFeatureNames={text.slideover.classFeaturesNames}
          />
          <SkillFeatModifier
            feats={advantageFeats}
            skill={skill}
            lang={lang}
            featNames={text.slideover.featNames}
          />
          <SkillEquipmentModifier
            character={character}
            characterSheet={characterSheet}
            equipments={advantageItems}
            skill={skill}
            advantage={true}
            lang={lang}
            equipmentNames={text.slideover.equipmentNames}
            equipmentDisadvantage={text.slideover.equipmentDisadvantage}
          />
          <SkillEquipmentModifier
            character={character}
            characterSheet={characterSheet}
            equipments={disadvantageItems}
            skill={skill}
            advantage={false}
            lang={lang}
            equipmentNames={text.slideover.equipmentNames}
            equipmentDisadvantage={text.slideover.equipmentDisadvantage}
          />
          <SkillConditionModifier
            characterSheet={characterSheet}
            conditionNames={text.slideover.conditionNames}
            exhaustionLevelSource={text.slideover.exhaustionLevelSource}
            lang={lang}
          />
        </div>
      )}
      <div className="mt-2.5">{text.slideover.description[skillName]}</div>
    </>
  );
}
