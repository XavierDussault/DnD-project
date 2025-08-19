import BuilderText from "@/locales/interfaces/CharacterBuilder/BuilderText";
import { BuilderHomeTextFr } from "./BuilderHomeTextFr";
import { BuilderMenuTextFr } from "./BuilderMenuTextFr";
import { BuilderBackgroundTextFr } from "./Background/BuilderBackgroundTextFr";
import { BuilderClassNameTextFr } from "./ClassName/BuilderClassNameTextFr";
import { BuilderSpeciesTextFr } from "./Species/BuilderSpeciesTextFr";
import { BuilderEquipmentTextFr } from "./BuilderEquipmentTextFr";
import { BuilderAbilityScoresTextFr } from "./AbilityScores/BuilderAbilityScoresTextFr";

export const BuilderTextFr: BuilderText = {
  characterName: {
    label: "Nom du personnage",
    default: "Personnage de {{userName}}",
  },
  previous: "Prec.",
  next: "Suiv.",
  menu: BuilderMenuTextFr,
  home: BuilderHomeTextFr,
  className: BuilderClassNameTextFr,
  background: BuilderBackgroundTextFr,
  species: BuilderSpeciesTextFr,
  abilityScores: BuilderAbilityScoresTextFr,
  equipment: BuilderEquipmentTextFr,
};
