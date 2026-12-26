import BuilderText from "@/locales/interfaces/CharacterBuilder/BuilderText";
import { BuilderAbilityScoresTextFr } from "./AbilityScores/BuilderAbilityScoresTextFr";
import { BuilderBackgroundTextFr } from "./Background/BuilderBackgroundTextFr";
import { BuilderSettingsTextFr } from "./BuilderHomeTextFr";
import { BuilderMenuTextFr } from "./BuilderMenuTextFr";
import { BuilderWhatsNextTextFr } from "./BuilderWhatsNextTextFr";
import { CharacterSheetTextFr } from "./CharacterSheet/CharacterSheetTextFr";
import { BuilderClassNameTextFr } from "./ClassName/BuilderClassNameTextFr";
import { BuilderEquipmentTextFr } from "./Equipment/BuilderEquipmentTextFr";
import { BuilderSpeciesTextFr } from "./Species/BuilderSpeciesTextFr";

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
  characterSheet: CharacterSheetTextFr,
};
