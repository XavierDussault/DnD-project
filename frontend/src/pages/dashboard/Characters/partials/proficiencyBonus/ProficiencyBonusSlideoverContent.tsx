import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import parse from "html-react-parser";

interface Props {
  readonly text: CharacterSheetText["proficiencyBonus"];
}

export default function ProficiencyBonusSlideoverContent({ text }: Props) {
  return (
    <div>
      <p>{text.slideover.characterBonus}</p>
      {parse(text.slideover.scalingTable)}
      <p>{text.slideover.monsterBonus}</p>
      <p>{text.slideover.usesLimit}</p>
      <p>{text.slideover.bonusFactor}</p>
      <p>{text.slideover.otherFactors}</p>
      <p>{text.slideover.generalRules}</p>
    </div>
  );
}
