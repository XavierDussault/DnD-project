import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import parse from "html-react-parser";

interface Props {
  readonly text: CharacterSheetText["hitPoints"];
}

export default function DeathSavingThrowRules({ text }: Props) {
  return (
    <div>
      <h2 className="my-2.5 font-roboto-condensed text-lg font-bold uppercase">
        {text.deathSavingThrowsRules.title}
      </h2>
      <div className="[&_p]:mb-3.75">
        <p>{parse(text.deathSavingThrowsRules.description)}</p>
        <hr />
        <p>{text.deathSavingThrowsRules.whenToRoll}</p>
        <p>{parse(text.deathSavingThrowsRules.successesAndFailures)}</p>
        <p>{text.deathSavingThrowsRules.countingSuccessesAndFailures}</p>
        <p>{parse(text.deathSavingThrowsRules.rolling1Or20)}</p>
        <p>{parse(text.deathSavingThrowsRules.damageAt0HitPoints)}</p>
      </div>
    </div>
  );
}
