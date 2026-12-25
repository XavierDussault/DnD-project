import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useState } from "react";
import { SpellCastingMethod } from "~dtos/types/character-class.type";
import Spell from "~dtos/types/spell.type";
import ToggableBody from "../../../../ToggableBody";
import { SpellSectionIds } from "../../../utils/spell-section-ids";
import SpellDescription from "./SpellDescription";
import SpellHeader from "./SpellHeader";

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
  readonly mode?: DisplayMode;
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
  mode = DisplayMode.REGULAR,
}: SpellCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Mounting the description downloads the spell texts: wait for the first open.
  const [wasOpened, setWasOpened] = useState(false);

  const handleOpen = (value: boolean) => {
    setIsOpen(value);
    setWasOpened(true);
  };

  return (
    <div className="my-2.5">
      <SpellHeader
        spell={spell}
        isOpen={isOpen}
        onOpen={handleOpen}
        text={text}
        isAdded={isAdded}
        lang={lang}
        canLearn={canLearn}
        spellcastingMethod={spellcastingMethod}
        onLearnClicked={() => onLearnClicked(spell)}
        onDeleteClicked={() => onDeleteClicked(spell)}
        sectionId={sectionId}
        alwaysReady={alwaysReady}
        mode={mode}
      />
      <ToggableBody isOpen={isOpen} mode={mode}>
        {wasOpened && (
          <SpellDescription
            spell={spell}
            lang={lang}
            text={text.description}
            mode={mode}
          />
        )}
      </ToggableBody>
    </div>
  );
}
