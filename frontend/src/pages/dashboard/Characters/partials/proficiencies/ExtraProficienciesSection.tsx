import { InputField } from "@/components/Base/Form/InputField";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import useCharacterSheet from "../../hooks/useCharacterSheet";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["proficiencies"];
}

export default function ExtraProficienciesSection({
  characterSheet,
  text,
}: Props) {
  const { updateSheet, removeProficiency } = useCharacterSheet(
    characterSheet.id,
  );

  const updateCharacterSheet = (
    section: keyof typeof characterSheet.proficiencies,
    field: "name" | "notes",
    index: number,
    value: string,
  ) => {
    const parsedValue = value.trim() === "" ? null : value.trim();
    const currentEntries = characterSheet.proficiencies[section];

    if (currentEntries[index] && parsedValue !== currentEntries[index][field]) {
      const updatedEntries = currentEntries.map((entry, i) =>
        i === index ? { ...entry, [field]: parsedValue } : entry,
      );

      updateSheet({ proficiencies: { [section]: updatedEntries } });
    }
  };

  const proficienciesSections = [
    {
      key: "armor",
      title: text.armor,
      display: characterSheet.proficiencies.armor,
    },
    {
      key: "weapons",
      title: text.weapons,
      display: characterSheet.proficiencies.weapons,
    },
    {
      key: "tools",
      title: text.tools,
      display: characterSheet.proficiencies.tools,
    },
    {
      key: "languages",
      title: text.languages,
      display: characterSheet.proficiencies.languages,
    },
  ];

  return (
    <div>
      {proficienciesSections.map(
        (section) =>
          section.display.length > 0 && (
            <div key={section.key}>
              <div>
                <h2 className="my-2.5 font-roboto-condensed text-xl font-bold uppercase">
                  {section.title}
                </h2>
              </div>
              <div className="mb-7.5 ml-2.5">
                {section.display.map((proficiency, index) => (
                  <div
                    className="not-first:mt-2.5 not-first:pt-2.5 not-first:border-t border-[#eaeaea]"
                    key={proficiency.name}
                  >
                    <div className="flex">
                      <div className="flex-1 font-roboto-condensed font-bold">
                        {typeof proficiency.name === "string" ? (
                          proficiency.name
                        ) : (
                          <div>
                            <div>
                              <InputField
                                name={`proficiencies.${section.key}[${index}].name`}
                                placeholder={text.slideover.enterName}
                                className="py-1.5"
                                containerClassName="m-0"
                                onBlur={(e) =>
                                  updateCharacterSheet(
                                    section.key as keyof CharacterSheet["proficiencies"],
                                    "name",
                                    index,
                                    e.currentTarget.value,
                                  )
                                }
                              />
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="ml-1.25 self-center">
                        <div>
                          <button
                            type="button"
                            className="duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-[3px] border border-theme-1 font-roboto text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]"
                            onClick={() =>
                              removeProficiency({
                                section:
                                  section.key as keyof CharacterSheet["proficiencies"],
                                index,
                              })
                            }
                          >
                            <span>{text.slideover.removeProficiency}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="mt-0.75">
                      <div>
                        <div>
                          <InputField
                            name={`proficiencies.${section.key}[${index}].notes`}
                            placeholder={text.slideover.sourcePlaceholder}
                            className="py-1.5"
                            containerClassName="m-0"
                            onBlur={(e) =>
                              updateCharacterSheet(
                                section.key as keyof CharacterSheet["proficiencies"],
                                "notes",
                                index,
                                e.currentTarget.value,
                              )
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ),
      )}
    </div>
  );
}
