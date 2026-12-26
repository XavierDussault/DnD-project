import Tippy from "@/components/Base/Tippy";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { TimeUnit } from "~dtos/enums/time-unit";
import Spell from "~dtos/types/spell.type";
import {
  getExtendsDuration,
  getScaledNumericWithDiff,
  hasScalingRule,
} from "../../../utils/spellsUtils";
import AreaShapeIcon from "../../AreaShapeIcon";
import { buildChargesNote, NotePart } from "./notesUtils";

const SCALED_COLOR = "text-[#1c9aef]";

const DURATION_UNIT_LABELS: Partial<Record<TimeUnit, string>> = {
  [TimeUnit.ROUND]: "Rnd",
  [TimeUnit.MINUTE]: "m",
  [TimeUnit.HOUR]: "h",
};

function buildCountNote(
  kind: "rays" | "targets",
  baseCount: number | undefined,
  scaling: Spell["scaling"],
  label: string,
  characterLevel: number,
  spellLevel: number,
): NotePart | null {
  if (baseCount === undefined || !hasScalingRule(scaling, kind)) {
    return null;
  }

  const { diff, isScaled } = getScaledNumericWithDiff(
    baseCount,
    scaling,
    characterLevel,
    spellLevel,
    kind,
  );

  const text = isScaled ? `${label} +${diff}` : `${label}: ${baseCount}`;

  return {
    key: kind,
    node: <span className={isScaled ? SCALED_COLOR : undefined}>{text}</span>,
  };
}

function buildDurationNote(
  duration: Spell["duration"],
  concentration: boolean,
  lang: string,
  formatDuration: (
    duration: NonNullable<Spell["duration"]>,
    concentration: boolean,
  ) => string,
): NotePart | null {
  if (!duration?.unit) {
    return null;
  }

  const unitLabel =
    duration.unit === TimeUnit.DAY
      ? lang === "en"
        ? "d"
        : "j"
      : DURATION_UNIT_LABELS[duration.unit];

  if (!unitLabel) {
    return null;
  }

  return {
    key: "duration",
    node: (
      <Tippy content={formatDuration(duration, concentration)}>
        <span>{`D: ${duration.value}${unitLabel}`}</span>
      </Tippy>
    ),
  };
}

export function buildAreaNote(
  area: Spell["area"],
  scaling: Spell["scaling"],
  characterLevel: number,
  spellLevel: number,
  feetLabel: string,
): NotePart | null {
  if (!area) {
    return null;
  }

  const { value: distance, isScaled } = scaling
    ? getScaledNumericWithDiff(
        area.distance,
        scaling,
        characterLevel,
        spellLevel,
        "area",
      )
    : { value: area.distance, isScaled: false };

  return {
    key: "area",
    node: (
      <span className={isScaled ? SCALED_COLOR : undefined}>
        <span>{`${distance} ${feetLabel}`}</span>
        <span className="ml-0.75 inline-flex size-4 align-top">
          <AreaShapeIcon shapeName={area.type} />
        </span>
      </span>
    ),
  };
}

function buildExtendedDurationNote(
  scaling: Spell["scaling"],
  characterLevel: number,
  spellLevel: number,
  label: string,
): NotePart | null {
  if (!getExtendsDuration(scaling, characterLevel, spellLevel)) {
    return null;
  }

  return {
    key: "extendedDuration",
    node: <span className={SCALED_COLOR}>{label}</span>,
  };
}

function buildComponentsNote(
  components: Spell["components"]["values"],
): NotePart | null {
  if (components.length === 0) {
    return null;
  }

  return {
    key: "components",
    node: (
      <span>
        {components.map((component, index) => (
          <span key={component}>
            {component.charAt(0).toLocaleUpperCase()}
            {index < components.length - 1 && "/"}
          </span>
        ))}
      </span>
    ),
  };
}

export function getSpellNotesParts(
  spell: Spell,
  characterLevel: number,
  spellLevel: number,
  text: {
    count: string;
    targets: string;
    extendedDuration: string;
    charges: string;
    spells: SpellCardText;
  },
  lang: string,
  remainingCharges?: number,
  maxCharges?: number,
) {
  return [
    buildExtendedDurationNote(
      spell.scaling,
      characterLevel,
      spellLevel,
      text.extendedDuration,
    ),
    buildChargesNote(text.charges, remainingCharges, maxCharges),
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
  ].filter((part): part is NotePart => Boolean(part));
}
