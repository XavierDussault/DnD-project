import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import parse from "html-react-parser";

interface Props {
  readonly text: CharacterSheetText["heroicInspiration"];
}

export default function HeroicInspirationSlideoverContent({ text }: Props) {
  return (
    <div>
      <p className="mb-3.75 mx-0 mt-2.5">{text.description}</p>
      <p className="mb-3.75 mx-0 mt-0">{parse(text.onlyOne)}</p>
      <p className="mb-3.75 mx-0 mt-0">{parse(text.gainInspiration)}</p>
      <p className="mb-3.75 mx-0 mt-0">{text.otherRules}</p>
    </div>
  );
}
