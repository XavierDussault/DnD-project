import Tippy from "@/components/Base/Tippy";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Fragment, ReactNode, useMemo } from "react";
import { TimeUnit } from "~dtos/enums/time-unit";
import Spell from "~dtos/types/spell.type";
import AreaShapeIcon from "./AreaShapeIcon";

interface Props {
  readonly spell: Spell;
  readonly spellLevel: number;
  readonly characterLevel: number;
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

interface NotePart {
  key: string;
  node: ReactNode;
}

function getScaledCount(
  level: number,
  startAt: number,
  every: number,
  increaseBy: number,
  baseCount: number,
): number {
  if (level < startAt) {
    return baseCount;
  }
  const steps = Math.floor((level - startAt) / every) + 1;
  return baseCount + steps * increaseBy;
}

export default function SpellNotes({
  spell,
  spellLevel,
  characterLevel,
  text,
  lang,
}: Props) {
  const rayCountNote = useMemo((): NotePart | null => {
    if (spell.baseCount === undefined || !spell.scaling) {
      return null;
    }

    const scaling = spell.scaling.find((s) => s.kind === "rays");
    if (!scaling) {
      return null;
    }

    const level = scaling.by === "characterLevel" ? characterLevel : spellLevel;
    const count = getScaledCount(
      level,
      scaling.startAt,
      scaling.every,
      scaling.increaseBy as number,
      spell.baseCount,
    );

    return { key: "rayCount", node: <span>{`${text.count}: ${count}`}</span> };
  }, [spell.baseCount, spell.scaling, characterLevel, spellLevel, text.count]);

  const durationNote = useMemo((): NotePart | null => {
    if (!spell.duration) {
      return null;
    }

    const unitLabels: Partial<Record<TimeUnit, string>> = {
      [TimeUnit.ROUND]: "Rnd",
      [TimeUnit.MINUTE]: "m",
      [TimeUnit.HOUR]: "h",
      [TimeUnit.DAY]: lang === "en" ? "d" : "j",
    };
    const unitLabel = spell.duration.unit
      ? unitLabels[spell.duration.unit]
      : undefined;
    if (!unitLabel) {
      return null;
    }

    return {
      key: "duration",
      node: (
        <Tippy
          content={text.spells.description.values.duration(
            spell.duration,
            spell.concentration,
          )}
        >
          <span>{`D: ${spell.duration.value}${unitLabel}`}</span>
        </Tippy>
      ),
    };
  }, [
    spell.duration,
    spell.concentration,
    lang,
    text.spells.description.values,
  ]);

  const areaNote = useMemo((): NotePart | null => {
    if (!spell.area) {
      return null;
    }

    return {
      key: "area",
      node: (
        <span>
          <span>{`${spell.area.distance} ${text.spells.description.values.feet}`}</span>
          <span className="inline-flex size-4 align-top">
            <AreaShapeIcon shapeName={spell.area.type} />
          </span>
        </span>
      ),
    };
  }, [spell.area, text.spells.description.values.feet]);

  const componentsNote = useMemo((): NotePart | null => {
    if (spell.components.values.length === 0) {
      return null;
    }

    return {
      key: "components",
      node: (
        <span>
          {spell.components.values.map((component, index) => (
            <span key={component}>
              {component.charAt(0).toLocaleUpperCase()}
              {index < spell.components.values.length - 1 && "/"}
            </span>
          ))}
        </span>
      ),
    };
  }, [spell.components.values]);

  const parts = useMemo(
    () =>
      [rayCountNote, durationNote, areaNote, componentsNote].filter(
        (part): part is NotePart => part !== null,
      ),
    [rayCountNote, durationNote, areaNote, componentsNote],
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
