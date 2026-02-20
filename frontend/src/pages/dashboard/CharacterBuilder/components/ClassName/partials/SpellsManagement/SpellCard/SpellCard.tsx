import Spell from "~dtos/constants/spells/spell";
import SpellHeader from "./SpellHeader";
import { useState } from "react";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import SpellDescription from "./SpellDescription";
import { SpellCastingMethod } from "~dtos/constants/classes/character-class";
import ToggableBody from "../../../../ToggableBody";
import { SpellSectionIds } from "../../../utils/spell-section-ids";

export interface SpellCardProps {
  readonly spell: Spell;
  readonly isAdded?: boolean;
  readonly text: SpellCardText;
  readonly lang: string;
  readonly canLearn: boolean;
  readonly spellcastingMethod: SpellCastingMethod;
  readonly onLearnClicked: (spell: Spell) => void;
  readonly onDeleteClicked: (spell: Spell) => void;
  readonly sectionId: SpellSectionIds;
  readonly alwaysReady: boolean;
}
export default function SpellCard({
  spell,
  isAdded = false,
  text,
  lang,
  canLearn,
  spellcastingMethod,
  onLearnClicked,
  onDeleteClicked,
  sectionId,
  alwaysReady,
}: SpellCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="my-2.5">
      <SpellHeader
        spell={spell}
        isOpen={isOpen}
        onOpen={(value: boolean) => setIsOpen(value)}
        text={text}
        isAdded={isAdded}
        lang={lang}
        canLearn={canLearn}
        spellcastingMethod={spellcastingMethod}
        onLearnClicked={() => onLearnClicked(spell)}
        onDeleteClicked={() => onDeleteClicked(spell)}
        sectionId={sectionId}
        alwaysReady={alwaysReady}
      />
      <ToggableBody isOpen={isOpen}>
        <SpellDescription spell={spell} lang={lang} text={text.description} />
      </ToggableBody>
    </div>
  );
}
