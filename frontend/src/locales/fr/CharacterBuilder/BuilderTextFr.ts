import BuilderText from "@/locales/interfaces/CharacterBuilder/BuilderText";
import { BuilderHomeTextFr } from "./BuilderHomeTextFr";
import { BuilderMenuTextFr } from "./BuilderMenuTextFr";
import { BuilderBackgroundTextFr } from "./BuilderBackgroundTextFr";
import { BuilderClassNameTextFr } from "./ClassName/BuilderClassNameTextFr";
import { BuilderSpeciesTextFr } from "./BuilderSpeciesTextFr";
import { BuilderEquipmentTextFr } from "./BuilderEquipmentTextFr";
import { BuilderAbilityScoresTextFr } from "./BuilderAbilityScoresTextFr";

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
  "ability-scores": BuilderAbilityScoresTextFr,
  equipment: BuilderEquipmentTextFr,
};
