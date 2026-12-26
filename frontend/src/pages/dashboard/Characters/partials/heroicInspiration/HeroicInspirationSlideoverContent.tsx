import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import parse from "html-react-parser";

interface Props {
  readonly text: CharacterSheetText["heroicInspiration"];
}

export default function HeroicInspirationSlideoverContent({ text }: Props) {
  return (
    <div className="mt-2.5">
      <p>{text.description}</p>
      <p>{parse(text.onlyOne)}</p>
      <p>{parse(text.gainInspiration)}</p>
      <p>{text.otherRules}</p>
    </div>
  );
}
