import BuilderText from "@/locales/interfaces/CharacterBuilder/BuilderText";
import { BuilderSettingsTextFr } from "./BuilderHomeTextFr";
import { BuilderMenuTextFr } from "./BuilderMenuTextFr";
import { BuilderBackgroundTextFr } from "./Background/BuilderBackgroundTextFr";
import { BuilderClassNameTextFr } from "./ClassName/BuilderClassNameTextFr";
import { BuilderSpeciesTextFr } from "./Species/BuilderSpeciesTextFr";
import { BuilderEquipmentTextFr } from "./Equipment/BuilderEquipmentTextFr";
import { BuilderAbilityScoresTextFr } from "./AbilityScores/BuilderAbilityScoresTextFr";
import { BuilderWhatsNextTextFr } from "./BuilderWhatsNextTextFr";

export const BuilderTextFr: BuilderText = {
  characterName: {
    label: "Nom du personnage",
    default: "Personnage de {{userName}}",
  },
  previous: "Prec.",
  next: "Suiv.",
  menu: BuilderMenuTextFr,
  settings: BuilderSettingsTextFr,
  className: BuilderClassNameTextFr,
  background: BuilderBackgroundTextFr,
  species: BuilderSpeciesTextFr,
  abilityScores: BuilderAbilityScoresTextFr,
  equipment: BuilderEquipmentTextFr,
  whatsNext: BuilderWhatsNextTextFr,
};
