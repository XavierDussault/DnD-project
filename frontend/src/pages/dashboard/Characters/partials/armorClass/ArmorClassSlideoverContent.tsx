import { InputField } from "@/components/Base/Form/InputField";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import AttunementIcon from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/AttunementIcon";
import { getRarityClassName } from "@/pages/dashboard/Equipment/utils/equipment-utils";
import clsx from "clsx";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { displayModifier } from "~dtos/utils/commonUtils";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import {
  ArmorClassFactor,
  getArmorClassBreakdown,
} from "../../utils/armorClassUtils";
import CustomizableSection from "../slideover/CustomizableSection";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly dexterityModifier: number;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["armorClass"];
  readonly lang: string;
}

export default function ArmorClassSlideoverContent({
  character,
  characterSheet,
  equippedItems,
  dexterityModifier,
  text,
  lang,
}: Props) {
  const { updateSheet } = useCharacterSheet(characterSheet.id);

  const armorClassBreakdown = getArmorClassBreakdown(
    character,
    equippedItems,
    dexterityModifier,
    characterSheet,
    lang,
    text.equipmentNames,
  );

  const getFactorLabel = (
    factorKey: keyof CharacterSheetText["armorClass"]["slideover"]["factorLabels"],
  ) => text.slideover.factorLabels[factorKey];

  const getSourceLabel = (
    sourceKey: keyof CharacterSheetText["armorClass"]["slideover"]["sourceLabels"],
  ) => text.slideover.sourceLabels[sourceKey];

  const updateCharacterSheet = (
    section: keyof typeof characterSheet.armorClass,
    field: "score" | "notes",
    value: string,
  ) => {
    const numericValue = Number.parseInt(value, 10);
    let parsedValue: string | number | null;
    if (field === "score") {
      parsedValue = Number.isNaN(numericValue) ? null : numericValue;
    } else {
      parsedValue = value.trim() === "" ? null : value.trim();
    }

    if (parsedValue !== characterSheet.armorClass[section][field]) {
      updateSheet({
        armorClass: {
          [section]: {
            [field]: parsedValue,
          },
        },
      });
    }
  };

  function renderMultipleSources(factor: ArmorClassFactor) {
    return factor.sources?.length ? (
      <span className="ml-1.25 text-[#75838b]">
        {"("}
        {factor.sources.map((source, sourceIndex) => (
          <span
            className={clsx([
              "inline-flex items-center",
              getRarityClassName(source.rarity),
            ])}
            key={`${source.name}-${sourceIndex}`}
          >
            {sourceIndex > 0 ? ", " : null}
            <span>{source.name}</span>
            {source.requiresAttunement && (
              <span className="ml-0.75 inline-flex align-middle">
                <AttunementIcon className="size-4" />
              </span>
            )}
          </span>
        ))}
        {")"}
      </span>
    ) : null;
  }

  return (
    <>
      <div
        className={`mt-2.5 border-t border-theme-1/60 pt-2.5 ${
          characterSheet.armorClass.currentAC.score === null
            ? "opacity-100"
            : "opacity-40"
        }`}
      >
        {armorClassBreakdown.factors
          .filter((factor) => factor.value !== 0)
          .map((factor) => (
            <div className="flex" key={factor.key}>
              <div className="w-7.5 font-roboto-condensed text-sm font-bold">
                {factor.key === "baseArmor" ? (
                  factor.value
                ) : (
                  <span className="inline-flex items-center align-top text-[#12181c]">
                    <span
                      className="mr-px text-xs"
                      aria-label={factor.value >= 0 ? "plus" : "minus"}
                    >
                      {displayModifier(factor.value)}
                    </span>
                    <span>{Math.abs(factor.value)}</span>
                  </span>
                )}
              </div>
              <div className="flex-1">
                <span>{getFactorLabel(factor.key)}</span>
                {factor.sourceKey ? (
                  <span className="ml-1.25 text-[#75838b]">
                    {"("}
                    <span>{getSourceLabel(factor.sourceKey)}</span>
                    {")"}
                  </span>
                ) : (
                  renderMultipleSources(factor)
                )}
              </div>
            </div>
          ))}
      </div>
      <CustomizableSection title={text.slideover.customizationTitle}>
        <div className="mt-1.25 mb-2.5 border border-[#eaeaea] bg-[#f9f9f9] p-2.5">
          <div className="flex flex-col gap-2">
            {Object.entries(characterSheet.armorClass).map(([key, _value]) => (
              <div className="flex flex-wrap" key={key}>
                <div className="mb-0.5 w-full text-[11px] font-bold">
                  {text.slideover.form[key as keyof typeof text.slideover.form]}
                </div>
                <div className="flex-1">
                  <InputField
                    name={`armorClass.${key}.score`}
                    type="number"
                    className="px-2.5 py-1.5"
                    containerClassName="m-0"
                    onBlur={(e) =>
                      updateCharacterSheet(
                        key as keyof typeof characterSheet.armorClass,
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
                    name={`armorClass.${key}.notes`}
                    placeholder={text.slideover.form.sourcePlaceholder}
                    className="py-1.5"
                    containerClassName="m-0"
                    onBlur={(e) =>
                      updateCharacterSheet(
                        key as keyof typeof characterSheet.armorClass,
                        "notes",
                        e.currentTarget.value,
                      )
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </CustomizableSection>
      <div>{text.slideover.description}</div>
    </>
  );
}
