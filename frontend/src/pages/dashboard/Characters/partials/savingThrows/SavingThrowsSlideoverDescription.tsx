import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";

interface Props{
    readonly text: CharacterSheetText["savingThrows"];
}

export default function SavingThrowsSlideoverDescription({ text }: Props) {
  return (
   <div className="mt-2.5">
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.description}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.howToRoll}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.modifiers}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.proficiencies}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.difficultyClass}</p>
        <p className="mb-3.75 mx-0 mt-0">{text.slideover.resultOutcome}</p>
      </div>
  );
}
