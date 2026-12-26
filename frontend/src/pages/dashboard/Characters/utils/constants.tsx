import AbilityText from "@/locales/interfaces/Character/AbilityText";
import DefenseTypeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/DefenseTypeText";
import ProficiencyLevelText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ProficiencyLevelText";
import SpeedTypeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SpeedTypeText";
import { Ability } from "~dtos/enums/ability";
import { DefenseType } from "~dtos/enums/defense-type";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import { SpeedType } from "~dtos/enums/speed-type";

export const getLanguages = () => [
  {
    value: "en",
    text: "English",
  },
  {
    value: "fr",
    text: "Français",
  },
];

export const getProficiencyLevelsOptions = (text: ProficiencyLevelText) => {
  return Object.values(ProficiencyLevel).map((value) => ({
    value,
    text: text[value],
  }));
};

export const getAbilitiesOption = (text: AbilityText) => {
  return Object.values(Ability).map((value) => ({
    value,
    text: text[value].substring(0, 3).toUpperCase(),
  }));
};

export const getSpeedTypesOptions = (text: SpeedTypeText) => {
  return Object.values(SpeedType).map((value) => ({
    value,
    text: text[value],
  }));
};

export const getDefenseTypesOptions = (text: DefenseTypeText) => {
  return Object.values(DefenseType).map((value) => ({
    value,
    text: text[value],
  }));
};
