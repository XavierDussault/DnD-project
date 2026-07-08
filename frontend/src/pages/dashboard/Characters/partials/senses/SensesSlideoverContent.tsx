import { InputField } from "@/components/Base/Form/InputField";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { SightType } from "~dtos/enums/sight-type";
import { Sights } from "~dtos/types/sights.type";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import CustomizableSection from "../slideover/CustomizableSection";

type UpdateFieldMap = {
  passivePerception: "score" | "notes";
  passiveInvestigation: "score" | "notes";
  passiveInsight: "score" | "notes";
  Blindsight: "range" | "notes";
  Darkvision: "range" | "notes";
  Tremorsense: "range" | "notes";
  Truesight: "range" | "notes";
};

interface Props {
  readonly passiveSkills: {
    passivePerception: number;
    passiveInvestigation: number;
    passiveInsight: number;
  };
  readonly characterSight: Sights;
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["senses"];
}

export default function SensesSlideoverContent({
  passiveSkills,
  characterSight,
  characterSheet,
  text,
}: Props) {
  const { updateSheet } = useCharacterSheet(characterSheet.id);

  const updateCharacterSheet = <T extends keyof CharacterSheet["senses"]>(
    section: T,
    field: UpdateFieldMap[T],
    value: string,
  ) => {
    const numericValue = Number.parseInt(value, 10);
    let parsedValue: string | number | null;

    if (field === "notes") {
      parsedValue = value.trim() === "" ? null : value.trim();
    } else {
      parsedValue = Number.isNaN(numericValue) ? null : numericValue;
    }

    if (
      parsedValue !==
      characterSheet.senses[section][
        field as keyof (typeof characterSheet.senses)[T]
      ]
    ) {
      updateSheet({
        senses: {
          [section]: {
            [field]: parsedValue,
          },
        },
      });
    }
  };

  const visibleVisionTypes = Object.values(SightType).filter(
    (sightType) =>
      (characterSheet.senses[sightType]?.range ?? 0) > 0 ||
      characterSight[sightType] > 0,
  );

  return (
    <>
      <div className="mt-2.5 border-t border-theme-1/60 pt-2.5">
        <div className="flex flex-col gap-1">
          <div className="flex items-center">
            <span className="mr-1.25">{`${text.passivePerception}:`}</span>
            <span className="font-roboto-condensed text-sm font-bold">
              <span className="text-[#12181c]">
                <span>
                  {characterSheet.senses.passivePerception?.score ??
                    passiveSkills.passivePerception}
                </span>
              </span>
            </span>
            {characterSheet.senses.passivePerception?.notes && (
              <span className="ml-2.5 flex-1 text-[#75838b]">
                {`(${characterSheet.senses.passivePerception?.notes})`}
              </span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-1.25">{`${text.passiveInvestigation}:`}</span>
            <span className="font-roboto-condensed text-sm font-bold">
              <span className="text-[#12181c]">
                <span>
                  {characterSheet.senses.passiveInvestigation?.score ??
                    passiveSkills.passiveInvestigation}
                </span>
              </span>
            </span>
            {characterSheet.senses.passiveInvestigation?.notes && (
              <span className="ml-2.5 flex-1 text-[#75838b]">
                {`(${characterSheet.senses.passiveInvestigation?.notes})`}
              </span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-1.25">{`${text.passiveInsight}:`}</span>
            <span className="font-roboto-condensed text-sm font-bold">
              <span className="text-[#12181c]">
                <span>
                  {characterSheet.senses.passiveInsight?.score ??
                    passiveSkills.passiveInsight}
                </span>
              </span>
            </span>
            {characterSheet.senses.passiveInsight?.notes && (
              <span className="ml-2.5 flex-1 text-[#75838b]">
                {`(${characterSheet.senses.passiveInsight?.notes})`}
              </span>
            )}
          </div>

          {visibleVisionTypes.map((sightType) => {
            const displayValue =
              characterSheet.senses[sightType]?.range ??
              characterSight[sightType];

            return (
              <div className="flex items-center" key={sightType}>
                <span className="mr-1.25">
                  {`${text.sightsTypes[sightType]}:`}
                </span>
                <span className="font-roboto-condensed text-sm font-bold">
                  <span className="text-[#12181c]">
                    <span>{displayValue}</span>
                    <span className={`ml-0.75 text-[10px] opacity-60`}>
                      {text.feet}
                    </span>
                  </span>
                </span>
                {characterSheet.senses[sightType]?.notes && (
                  <span className="ml-2.5 flex-1 text-[#75838b]">
                    {`(${characterSheet.senses[sightType]?.notes})`}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <CustomizableSection title={text.form.customizationTitle}>
        <div className="mt-1.25 mb-2.5 border border-[#eaeaea] bg-[#f9f9f9] p-2.5">
          <div className="flex flex-col gap-2">
            {Object.entries(characterSheet.senses).map(([sense, senseData]) => (
              <div className="flex flex-wrap" key={sense}>
                <div className="mb-0.5 w-full text-[11px] font-bold">
                  {text.sightsTypes[sense as SightType] ??
                    text.form[sense as keyof typeof text.form]}
                </div>
                <div className="flex-1">
                  <InputField
                    name={`senses.${sense}.range`}
                    type="number"
                    className="px-2.5 py-1.5"
                    containerClassName="m-0"
                    onBlur={(e) =>
                      updateCharacterSheet(
                        sense as keyof CharacterSheet["senses"],
                        "range",
                        e.currentTarget.value,
                      )
                    }
                    min={0}
                    max={10000}
                    step={1}
                    placeholder={
                      "range" in senseData
                        ? text.form.distance
                        : text.form.scorePlaceholder
                    }
                  />
                </div>
                <div className="flex-2 pl-1.25">
                  <InputField
                    name={`senses.${sense}.notes`}
                    placeholder={text.form.sourcePlaceholder}
                    className="py-1.5"
                    containerClassName="m-0"
                    onBlur={(e) =>
                      updateCharacterSheet(
                        sense as keyof CharacterSheet["senses"],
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
      <div>
        <p className="mb-3.75 mx-0 mt-0">
          <b>{text.passiveChecks}</b>
          <br />
          {text.passiveChecksDescription}
        </p>
        <p className="mb-3.75 mx-0 mt-0">{text.specialSenses}</p>
        <p className="mb-3.75 mx-0 mt-0">
          <b>{text.sightsTypes.Blindsight}</b>
          <br />
          {text.blindsightDescription}
        </p>
        <p className="mb-3.75 mx-0 mt-0">{text.eyelessCreatures}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.naturallyBlindMonster}</p>
        <p className="mb-3.75 mx-0 mt-0">
          <b>{text.sightsTypes.Darkvision}</b>
          <br />
          {text.darkvisionDescription}{" "}
        </p>
        <p className="mb-3.75 mx-0 mt-0">
          <b>{text.sightsTypes.Tremorsense}</b>
          <br />
          {text.tremorsenseDescription}
        </p>
        <p className="mb-3.75 mx-0 mt-0">{text.tremorsenseUsage}</p>
        <p className="mb-3.75 mx-0 mt-0">
          <b>{text.sightsTypes.Truesight}</b>
          <br />
          {text.truesightDescription}{" "}
        </p>
      </div>
    </>
  );
}
