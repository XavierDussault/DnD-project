import { ActionTextEn } from "@/locales/en/ActionTextEn";
import { AbilityTextEn } from "@/locales/en/Character/AbilityTextEn";
import { DamageTypeTextEn } from "@/locales/en/Character/DamageTypeTextEn";
import { MagicSchoolTextEn } from "@/locales/en/Character/MagicSchoolTextEn";
import { SpellTextEn } from "@/locales/en/Character/SpellTextEn";
import { TimeUnitTextEn } from "@/locales/en/Character/TimeUnitTextEn";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { Source } from "~dtos/enums/source";
import { SpellDuration } from "~dtos/types/spell.type";
import { SlotRechargeTextEn } from "../../CharacterSheet/SlotRechargeTextEn";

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

const levelAbrTranslation = (level: number) => {
  if (level === 0) {
    return "Cantrip";
  }
  if (level === 1) {
    return `${level}st`;
  }
  if (level === 2) {
    return `${level}nd`;
  }
  if (level === 3) {
    return `${level}rd`;
  }

  return `${level}th`;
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
    unprepare: "Unprepare",
    remove: ActionTextEn.remove,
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
      attackAndSave: "Attack/Save",
      source: "Source",
    },
    values: {
      castingTime: castingTimeTranslation,
      range: rangeTranslation,
      feet: feetText,
      duration: durationTranslation,
      attackAndSave: AbilityTextEn,
      source: sourceTranslation,
    },
    spellCasting: {
      levelLabel: "Level",
      cast: "Cast",
      level: levelAbrTranslation,
      spells: "Spells",
      pact: "Pact",
      atWill: "At Will",
      ritual: "Ritual",
      ki: "Ki",
      charges: "Charges",
      charge: "Charge",
      recharge: "Recharge",
      extendedDuration: "Extended Duration: (See Desciption)",
      extendedArea: "Extended Area",
      rays: "rays",
      targets: "targets",
      additionnalRays: "Additional Rays",
      additionnalTargetss: "Additional Targets",
      damage: "Damage",
      extraDamage: "Extra Damage",
      feet: "feet",
      damageTypes: DamageTypeTextEn,
      slotRecharge: SlotRechargeTextEn,
    },
  },
};
