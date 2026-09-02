import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { Fragment, useMemo } from "react";
import Spell from "~dtos/types/spell.type";
import {
  buildAreaNote,
  buildChargesNote,
  buildComponentsNote,
  buildCountNote,
  buildDurationNote,
  buildExtendedDurationNote,
  NotePart,
} from "./spellNotesUtils";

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
      [
        buildExtendedDurationNote(
          spell.scaling,
          characterLevel,
          spellLevel,
          text.extendedDuration,
        ),
        buildChargesNote(remainingCharges, maxCharges, text.charges),
        buildCountNote(
          "rays",
          spell.baseCount,
          spell.scaling,
          text.count,
          characterLevel,
          spellLevel,
        ),
        buildCountNote(
          "targets",
          spell.baseCount,
          spell.scaling,
          text.targets,
          characterLevel,
          spellLevel,
        ),
        spell.duration &&
          buildDurationNote(
            spell.duration,
            spell.concentration,
            lang,
            text.spells.description.values.duration,
          ),
        buildAreaNote(
          spell.area,
          spell.scaling,
          characterLevel,
          spellLevel,
          text.spells.description.values.feet,
        ),
        buildComponentsNote(spell.components.values),
      ].filter((part): part is NotePart => Boolean(part)),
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

  return (
    <div>
      {parts.map((part, index) => (
        <Fragment key={part.key}>
          {part.node}
          {index < parts.length - 1 && (
            <span className="text-[#75838b]">, </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}
