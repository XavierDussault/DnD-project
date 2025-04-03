import { ActionTextEn } from "@/locales/en/ActionTextEn";
import { AbilityTextEn } from "@/locales/en/Character/AbilityTextEn";
import { MagicSchoolTextEn } from "@/locales/en/Character/MagicSchoolTextEn";
import { SpellTextEn } from "@/locales/en/Character/SpellTextEn";
import { TimeUnitTextEn } from "@/locales/en/Character/TimeUnitTextEn";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { SpellDuration } from "~dtos/constants/spells/spell";
import { Source } from "~dtos/enums/source";

const legacyText = "Legacy";
const feetText = "ft.";

const levelTranslation = (level: number) => {
  if (level === 0) {
    return "Cantrip";
  }
  if (level === 1) {
    return `${level}st Level`;
  }
  if (level === 2) {
    return `${level}nd Level`;
  }
  if (level === 3) {
    return `${level}rd Level`;
  }

  return `${level}th Level`;
};

const castingTimeTranslation = (duration: SpellDuration) =>
  `${duration.value} ${duration?.unit ? TimeUnitTextEn[duration?.unit] : ""}`;

const rangeTranslation = (range: number) => {
  if (range === 0) {
    return "Touch";
  }
  if (range === -1) {
    return "Self";
  }
  if (range === -2) {
    return "Sight";
  }
  if (range === -3) {
    return "Unlimited";
  }
  return `${range} ${feetText}`;
};

const durationTranslation = (
  duration: SpellDuration,
  concentration: boolean,
) => {
  const { value } = duration;
  if (value === 0) {
    return "Instantaeous";
  }
  if (value === -1) {
    return "Until Dispelled";
  }
  if (value === -2) {
    return "Until Dispelled or Triggered";
  }
  if (value === 0 - 3) {
    return "Special";
  }
  const durationText = castingTimeTranslation(duration);
  return concentration ? `Concentration, up to ${durationText}` : durationText;
};

const sourceTranslation = (source: Source, edition?: number) => {
  const editionText = edition ? ` (${edition})` : "";
  return `${source}${editionText}`;
};

export const SpellCardTextEn: SpellCardText = {
  header: {
    names: SpellTextEn,
    concentration: "Concentration",
    legacy: legacyText,
    level: levelTranslation,
    learn: "Learn",
    prepare: "Prepare",
    delete: ActionTextEn.delete,
  },
  description: {
    legacy: legacyText,
    level: levelTranslation,
    magicSchools: MagicSchoolTextEn,
    labels: {
      castingTime: "Casting Time",
      rangeAndArea: "Range/Area",
      components: "Components",
      duration: "Duration",
      attackAndsave: "Attack/Save",
      source: "Source",
    },
    values: {
      castingTime: castingTimeTranslation,
      range: rangeTranslation,
      feet: feetText,
      duration: durationTranslation,
      attackAndsave: AbilityTextEn,
      source: sourceTranslation,
    },
  },
};
