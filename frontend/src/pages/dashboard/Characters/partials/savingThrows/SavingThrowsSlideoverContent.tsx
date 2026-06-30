import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { ModifierEntry } from "../../utils/skillsUtils";
import ModifierEntryRow from "./ModifierEntryRow";
import SavingThrowsGrid from "./SavingThrowsGrid";
import SavingThrowsSlideoverDescription from "./SavingThrowsSlideoverDescription";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["savingThrows"];
  readonly modifierEntries: ModifierEntry[];
}

export default function SavingThrowsSlideoverContent({
  character,
  characterSheet,
  text,
  modifierEntries,
}: Props) {
  return (
    <>
      <div className="my-2.5 border-b border-theme-1/60">
        <SavingThrowsGrid
          character={character}
          characterSheet={characterSheet}
          text={text}
          className="max-w-61.25! mx-auto!"
        />
      </div>
      {modifierEntries.length > 0 && (
        <div className="gap-y-1.25 my-2.5 flex flex-col border-b border-theme-1/60 pb-2.5">
          <h2 className="my-2.5 font-roboto-condensed text-xl font-bold uppercase">
            {text.slideover.savingThrowModifiers}
          </h2>
          <div className="gap-1.25 flex flex-col">
            {modifierEntries.map((entry, i) => (
              <ModifierEntryRow
                key={`${entry.sources.map((s) => s.name).join("-")}-${i}`}
                entry={entry}
              />
            ))}
          </div>
        </div>
      )}
      <SavingThrowsSlideoverDescription text={text} />
    </>
  );
}
