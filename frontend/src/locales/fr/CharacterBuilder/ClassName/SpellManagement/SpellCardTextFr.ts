import { ActionTextFr } from "@/locales/fr/ActionTextFr";
import { AbilityTextFr } from "@/locales/fr/Character/AbilityTextFr";
import { MagicSchoolTextFr } from "@/locales/fr/Character/MagicSchoolTextFr";
import { SpellTextFr } from "@/locales/fr/Character/SpellTextFr";
import { TimeUnitTextFr } from "@/locales/fr/Character/TimeUnitTextFr";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { SpellDuration } from "~dtos/constants/spells/spell";
import { Source } from "~dtos/enums/source";

const legacyText = "Héritage";
const feetText = "pieds";

const levelTranslation = (level: number) => {
  if (level === 0) {
    return "Tour de magie";
  }
  return `Niveau ${level}`;
};

const castingTimeTranslation = (duration: SpellDuration) =>
  `${duration.value} ${duration?.unit ? TimeUnitTextFr[duration?.unit] : ""}`;

const rangeTranslation = (range: number) => {
  if (range === 0) {
    return "Contact";
  }
  if (range === -1) {
    return "Soi";
  }
  if (range === -2) {
    return "À portée de vue";
  }
  if (range === -3) {
    return "Illimité";
  }
  return `${range} ${feetText}`;
};

const durationTranslation = (
  duration: SpellDuration,
  concentration: boolean,
) => {
  const { value } = duration;
  if (value === 0) {
    return "Instantanné";
  }
  if (value === -1) {
    return "Jusqu'à être dissipé";
  }
  if (value === -2) {
    return "Jusqu'à être dissipé ou déclanché";
  }
  if (value === 0 - 3) {
    return "Spécial";
  }
  const durationText = castingTimeTranslation(duration);
  return concentration
    ? `Concentration, jusqu'à ${durationText}`
    : durationText;
};

const sourceTranslation = (source: Source, edition?: number) => {
  const editionText = edition ? ` (${edition})` : "";
  return `${source}${editionText}`;
};

export const SpellCardTextFr: SpellCardText = {
  header: {
    names: SpellTextFr,
    concentration: "Concentration",
    legacy: legacyText,
    level: levelTranslation,
    learn: "Apprendre",
    prepare: "Préparer",
    delete: ActionTextFr.delete,
  },
  description: {
    legacy: legacyText,
    level: levelTranslation,
    magicSchools: MagicSchoolTextFr,
    labels: {
      castingTime: "Temps d'incantation",
      rangeAndArea: "Portée/Zone",
      components: "Composants",
      duration: "Durée",
      attackAndsave: "Attaque/Sauvegarde",
      source: "Source",
    },
    values: {
      castingTime: castingTimeTranslation,
      range: rangeTranslation,
      feet: feetText,
      duration: durationTranslation,
      attackAndsave: AbilityTextFr,
      source: sourceTranslation,
    },
  },
};
