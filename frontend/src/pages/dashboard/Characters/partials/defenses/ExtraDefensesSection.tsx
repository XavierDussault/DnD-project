import { InputField } from "@/components/Base/Form/InputField";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { DefenseType } from "~dtos/enums/defense-type";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import { getDefenseEntryLabel } from "../../utils/defenseOptionUtils";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["defenses"];
}

export default function ExtraDefensesSection({ characterSheet, text }: Props) {
  const { updateSheet, removeDefense } = useCharacterSheet(characterSheet.id);

  const updateCharacterSheet = (
    section: DefenseType,
    index: number,
    value: string,
  ) => {
    const parsedValue = value.trim() === "" ? null : value.trim();
    const currentEntries = characterSheet.defenses[section];

    if (currentEntries[index] && parsedValue !== currentEntries[index].notes) {
      const updatedEntries = currentEntries.map((entry, i) =>
        i === index ? { ...entry, notes: parsedValue } : entry,
      );

      updateSheet({ defenses: { [section]: updatedEntries } });
    }
  };

  const defensesSections = [
    {
      key: DefenseType.RESISTANCE,
      title: text.slideover.resistances,
      display: characterSheet.defenses.Resistance,
    },
    {
      key: DefenseType.IMMUNITY,
      title: text.slideover.immunities,
      display: characterSheet.defenses.Immunity,
    },
    {
      key: DefenseType.VULNERABILITY,
      title: text.slideover.vulnerabilities,
      display: characterSheet.defenses.Vulnerability,
    },
  ];

  return (
    <div>
      {defensesSections.map(
        (section) =>
          section.display.length > 0 && (
            <div key={section.key}>
              <div>
                <h2 className="my-2.5 font-roboto-condensed text-xl font-bold uppercase">
                  {section.title}
                </h2>
              </div>
              <div className="mb-7.5 ml-2.5">
                {section.display.map((defense, index) => (
                  <div
                    className="not-first:mt-2.5 not-first:pt-2.5 not-first:border-t border-[#eaeaea]"
                    key={`${defense.category}-${defense.key}-${
                      defense.qualifier ?? ""
                    }`}
                  >
                    <div className="flex">
                      <div className="flex-1 font-roboto-condensed font-bold">
                        {getDefenseEntryLabel(defense, text)}
                      </div>
                      <div className="ml-1.25 self-center">
                        <div>
                          <button
                            type="button"
                            className="duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-[3px] border border-theme-1 font-roboto text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]"
                            onClick={() =>
                              removeDefense({
                                section: section.key,
                                index,
                              })
                            }
                          >
                            <span>{text.slideover.removeDefense}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="mt-0.75">
                      <div>
                        <div>
                          <InputField
                            name={`defenses.${section.key}[${index}].notes`}
                            placeholder={text.slideover.sourcePlaceholder}
                            className="py-1.5"
                            containerClassName="m-0"
                            onBlur={(e) =>
                              updateCharacterSheet(
                                section.key as keyof CharacterSheet["defenses"],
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
