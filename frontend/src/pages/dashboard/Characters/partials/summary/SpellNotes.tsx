import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { useMemo } from "react";
import Spell from "~dtos/types/spell.type";
import ItemRowNotes from "./ItemRowNotes";
import { getSpellNotesParts } from "./utils/spellNotesUtils";

interface Props {
  readonly spell: Spell;
  readonly spellLevel: number;
  readonly characterLevel: number;
  readonly remainingCharges?: number;
  readonly maxCharges?: number;
  readonly text: {
    count: string;
    targets: string;
    extendedDuration: string;
    charges: string;
    spells: SpellCardText;
  };
  readonly lang: string;
}

export default function SpellNotes({
  spell,
  spellLevel,
  characterLevel,
  remainingCharges,
  maxCharges,
  text,
  lang,
}: Props) {
  const parts = useMemo(
    () =>
      getSpellNotesParts(
        spell,
        characterLevel,
        spellLevel,
        text,
        lang,
        remainingCharges,
        maxCharges,
      ),
    [
      spell,
      characterLevel,
      spellLevel,
      remainingCharges,
      maxCharges,
      text,
      lang,
    ],
  );

  return <ItemRowNotes parts={parts} />;
}
