import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { DefenseEntry } from "../../utils/defenseUtils";
import DefenseTypeEntry from "./DefenseTypeEntry";

interface Props {
  readonly title: string;
  readonly entries: DefenseEntry[];
  readonly text: CharacterSheetText["defenses"];
}

export default function SlideoverDefenseTypeGroup({
  title,
  entries,
  text,
}: Props) {
  return (
    <div className="not-first:mt-5 first:mt-2.5">
      <div className="mb-2.5 font-roboto-condensed text-base font-bold uppercase">
        {title}
      </div>
      <div className="flex flex-col gap-2.5">
        {entries.map((entry) => (
          <DefenseTypeEntry key={entry.key} entry={entry} text={text} />
        ))}
      </div>
    </div>
  );
}
