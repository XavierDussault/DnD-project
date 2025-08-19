import BuilderText from "@/locales/interfaces/CharacterBuilder/BuilderText";
import { BuilderHomeTextEn } from "./BuilderHomeTextEn";
import { BuilderMenuTextEn } from "./BuilderMenuTextEn";
import { BuilderClassNameTextEn } from "./ClassName/BuilderClassNameTextEn";
import { BuilderBackgroundTextEn } from "./Background/BuilderBackgroundTextEn";
import { BuilderSpeciesTextEn } from "./Species/BuilderSpeciesTextEn";
import { BuilderEquipmentTextEn } from "./BuilderEquipmentTextEn";
import { BuilderAbilityScoresTextEn } from "./AbilityScores/BuilderAbilityScoresTextEn";

export const BuilderTextEn: BuilderText = {
  characterName: {
    label: "Character’s Name",
    default: "{{userName}}’s Character",
  },
  previous: "Prev",
  next: "Next",
  menu: BuilderMenuTextEn,
  home: BuilderHomeTextEn,
  className: BuilderClassNameTextEn,
  background: BuilderBackgroundTextEn,
  species: BuilderSpeciesTextEn,
  abilityScores: BuilderAbilityScoresTextEn,
  equipment: BuilderEquipmentTextEn,
};
