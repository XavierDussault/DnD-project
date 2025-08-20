import { useState } from "react";
import DiceRollSectionHeader from "./DiceRollSectionHeader";
import DiceRollSectionBody from "./DiceRollSectionBody";
import { Character } from "~dtos/dto/character-dto";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";

export interface DiceRollSectionBodyProps {
  readonly character: Character;
  readonly text: BuilderAbilityScoresText["rolledSection"];
  readonly lang: string;
}

export default function DiceRollSection({
  character,
  text,
  lang,
}: DiceRollSectionBodyProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-4">
      <DiceRollSectionHeader
        isOpen={isOpen}
        onOpen={setIsOpen}
        headerText={text.header}
      />
      {isOpen && (
        <DiceRollSectionBody character={character} text={text} lang={lang} />
      )}
    </div>
  );
}
