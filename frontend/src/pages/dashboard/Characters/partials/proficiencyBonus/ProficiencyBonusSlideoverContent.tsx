import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import parse from "html-react-parser";

interface Props {
  readonly text: CharacterSheetText["proficiencyBonus"];
}

export default function ProficiencyBonusSlideoverContent({ text }: Props) {
  return (
    <div>
      <p className="mb-3.75 mx-0 mt-0">{text.slideover.characterBonus}</p>

      {parse(text.slideover.scalingTable)}

      <p className="mb-3.75 mx-0 mt-0">{text.slideover.monsterBonus}</p>
      <p className="mb-3.75 mx-0 mt-0">{text.slideover.usesLimit}</p>
      <p className="mb-3.75 mx-0 mt-0">{text.slideover.bonusFactor}</p>
      <p className="mb-3.75 mx-0 mt-0">{text.slideover.otherFactors}</p>
      <p className="mb-3.75 mx-0 mt-0">{text.slideover.generalRules}</p>
    </div>
  );
}
