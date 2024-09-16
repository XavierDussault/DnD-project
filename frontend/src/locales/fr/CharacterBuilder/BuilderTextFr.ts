import BuilderText from "@/locales/interfaces/CharacterBuilder/BuilderText";
import { BuilderHomeTextFr } from "./BuilderHomeTextFr";
import { BuilderMenuTextFr } from "./BuilderMenuTextFr";

export const BuilderTextFr: BuilderText = {
  characterName: {
    label: "Nom du personnage",
    default: "Personnage de {{userName}}",
  },
  previous: "Prec.",
  next: "Suiv.",
  menu: BuilderMenuTextFr,
  home: BuilderHomeTextFr,
};
