import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";

interface Props {
  readonly text: CharacterSheetText["savingThrows"];
}

export default function SavingThrowsSlideoverDescription({ text }: Props) {
  return (
    <div className="mt-2.5">
      <p>{text.slideover.description}</p>
      <p>{text.slideover.howToRoll}</p>
      <p>{text.slideover.modifiers}</p>
      <p>{text.slideover.proficiencies}</p>
      <p>{text.slideover.difficultyClass}</p>
      <p>{text.slideover.resultOutcome}</p>
    </div>
  );
}
