import Spell from "~dtos/constants/spells/spell";
import SpellHeader from "./SpellHeader";
import { useState } from "react";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import SpellDescription from "./SpellDescription";

export interface SpellCardProps {
  readonly spell: Spell;
  readonly isAdded?: boolean;
  readonly isKnown?: boolean;
  readonly text: SpellCardText;
  readonly lang: string;
  readonly canLearn: boolean;
  readonly onLearnClicked: (spell: Spell) => void;
  readonly onDeleteClicked: (spell: Spell) => void;
}
export default function SpellCard({
  spell,
  isAdded = false,
  isKnown = false,
  text,
  lang,
  canLearn,
  onLearnClicked,
  onDeleteClicked,
}: SpellCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="my-2.5">
      <SpellHeader
        spell={spell}
        isOpen={isOpen}
        onOpen={(value: boolean) => setIsOpen(value)}
        isAdded={isAdded}
        isKnown={isKnown}
        text={text}
        lang={lang}
        canLearn={canLearn}
        onLearnClicked={() => onLearnClicked(spell)}
        onDeleteClicked={() => onDeleteClicked(spell)}
      />
      {isOpen && (
        <SpellDescription spell={spell} lang={lang} text={text.description} />
      )}
    </div>
  );
}
