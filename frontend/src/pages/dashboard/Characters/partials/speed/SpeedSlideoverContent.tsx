import { InputField } from "@/components/Base/Form/InputField";
import CustomSelect from "@/components/Select/CustomSelect";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import parse from "html-react-parser";
import { useFormContext } from "react-hook-form";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { SpeedType } from "~dtos/enums/speed-type";
import { CharacterSpeeds } from "~dtos/types/speeds.type";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import { getSpeedTypesOptions } from "../../utils/constants";
import CustomizableSection from "../slideover/CustomizableSection";

interface Props {
  readonly characterSpeeds: CharacterSpeeds;
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["speeds"];
}

export default function SpeedSlideoverContent({
  characterSpeeds,
  characterSheet,
  text,
}: Props) {
  const { control, getValues } = useFormContext();

  const { updateSheet } = useCharacterSheet(characterSheet.id);

  const updateCharacterSheet = (
    section: keyof typeof characterSheet.speeds,
    field: "speed" | "notes",
    value: string,
  ) => {
    const numericValue = Number.parseInt(value, 10);
    let parsedValue: string | number | null;

    if (field === "speed") {
      parsedValue = Number.isNaN(numericValue) ? null : numericValue;
    } else {
      parsedValue = value.trim() === "" ? null : value.trim();
    }

    if (
      section === "display" &&
      parsedValue &&
      typeof parsedValue === "string" &&
      parsedValue !== characterSheet.speeds.display
    ) {
      updateSheet({
        speeds: {
          display: parsedValue as SpeedType,
        },
      });
    } else if (
      section !== "display" &&
      parsedValue !== characterSheet.speeds[section][field]
    ) {
      updateSheet({
        speeds: {
          [section]: {
            [field]: parsedValue,
          },
        },
      });
    }
  };

  const visibleSpeedTypes = Object.values(SpeedType).filter(
    (speedType) =>
      (characterSheet.speeds[speedType]?.speed ?? 0) > 0 ||
      characterSpeeds.base[speedType] > 0,
  );

  const isSpeedSuppressed = (speedType: SpeedType) =>
    characterSpeeds.base[speedType] > 0 &&
    characterSpeeds.effective[speedType] === 0;

  return (
    <>
      <div
        className={`mt-2.5 border-t border-theme-1/60 pt-2.5 ${
          characterSheet.armorClass.currentAC.score === null
            ? "opacity-100"
            : "opacity-40"
        }`}
      >
        <div className="flex flex-col gap-1">
          {visibleSpeedTypes.map((speedType) => {
            const suppressed = isSpeedSuppressed(speedType);
            const displayValue =
              characterSheet.speeds[speedType]?.speed ??
              characterSpeeds.effective[speedType];

            return (
              <div className="flex items-center" key={speedType}>
                <span className="w-17.5 mr-1.25">
                  {text.speedTypes[speedType]}
                </span>
                <span className="pl-1.25 font-roboto-condensed text-sm font-bold">
                  <span
                    className={suppressed ? "text-[#75838b]" : "text-[#12181c]"}
                  >
                    <span className={suppressed ? "line-through" : ""}>
                      {suppressed
                        ? characterSpeeds.base[speedType]
                        : displayValue}
                    </span>
                    <span
                      className={`ml-0.75 text-[10px] opacity-60 ${
                        suppressed ? "line-through" : ""
                      }`}
                    >
                      {text.feet}
                    </span>
                  </span>
                  {suppressed && (
                    <span className="ml-1.5 text-[10px] font-normal text-[#c0392b]">
                      {`0 ${text.feet}`}
                    </span>
                  )}
                </span>
                {characterSheet.speeds[speedType]?.notes && (
                  <span className="ml-2.5 flex-1 text-[#75838b]">
                    {`(${characterSheet.speeds[speedType]?.notes})`}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <CustomizableSection title={text.slideover.customizationTitle}>
        <h2 className="my-2.5 font-roboto-condensed text-xl font-bold uppercase">
          {text.slideover.overrideSpeeds}
        </h2>
        <div className="mt-1.25 mb-2.5 border border-[#eaeaea] bg-[#f9f9f9] p-2.5">
          <div className="flex flex-col gap-2">
            {Object.entries(characterSheet.speeds)
              .filter(([key, _value]) => key !== "display")
              .map(([key, _value]) => (
                <div className="flex flex-wrap" key={key}>
                  <div className="mb-0.5 w-full text-[11px] font-bold">
                    {text.speedTypes[key as keyof typeof text.speedTypes]}
                  </div>
                  <div className="flex-1">
                    <InputField
                      name={`speeds.${key}.speed`}
                      type="number"
                      className="px-2.5 py-1.5"
                      containerClassName="m-0"
                      onBlur={(e) =>
                        updateCharacterSheet(
                          key as keyof typeof characterSheet.speeds,
                          "speed",
                          e.currentTarget.value,
                        )
                      }
                      min={0}
                      max={10000}
                      step={1}
                      placeholder={text.slideover.speedDistance}
                    />
                  </div>
                  <div className="flex-2 pl-1.25">
                    <InputField
                      name={`speeds.${key}.notes`}
                      placeholder={text.slideover.sourcePlaceholder}
                      className="py-1.5"
                      containerClassName="m-0"
                      onBlur={(e) =>
                        updateCharacterSheet(
                          key as keyof typeof characterSheet.speeds,
                          "notes",
                          e.currentTarget.value,
                        )
                      }
                    />
                  </div>
                </div>
              ))}
          </div>
          <h2 className="my-2.5 font-roboto-condensed text-xl font-bold uppercase">
            {text.slideover.setMovementDisplay}
          </h2>
          <CustomSelect
            id={`speeds.display`}
            options={getSpeedTypesOptions(text.speedTypes)}
            name={`speeds.display`}
            control={control}
            value={getValues(`speeds.display`)}
            onChange={(speedType) =>
              updateCharacterSheet("display", "notes", speedType)
            }
            placeholder={text.slideover.selectOptions.placeholder(
              text.slideover.selectOptions.placeholdersValues["defaultOption"],
            )}
            className="[&>div>button]:py-1"
            hasRequiredValue={false}
            sortOptions={false}
          />
        </div>
      </CustomizableSection>
      <div>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.description}</p>
        <p className="mb-3.75 mx-0 mt-0">
          {text.slideover.otherSpeedDescription}
        </p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.usingStrength}</p>
        <p className="mb-3.75 mx-0 mt-0">{parse(text.slideover.longJump)}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.jumpingRule}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.jumpLanding}</p>
        <p className="mb-3.75 mx-0 mt-0">{parse(text.slideover.highJump)}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.reach}</p>
      </div>
    </>
  );
}
