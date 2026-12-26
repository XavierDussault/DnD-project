import BuilderText from "@/locales/interfaces/CharacterBuilder/BuilderText";
import { BuilderAbilityScoresTextEn } from "./AbilityScores/BuilderAbilityScoresTextEn";
import { BuilderBackgroundTextEn } from "./Background/BuilderBackgroundTextEn";
import { BuilderSettingsTextEn } from "./BuilderHomeTextEn";
import { BuilderMenuTextEn } from "./BuilderMenuTextEn";
import { BuilderWhatsNextTextEn } from "./BuilderWhatsNextTextEn";
import { CharacterSheetTextEn } from "./CharacterSheet/CharacterSheetTextEn";
import { BuilderClassNameTextEn } from "./ClassName/BuilderClassNameTextEn";
import { BuilderEquipmentTextEn } from "./Equipment/BuilderEquipmentTextEn";
import { BuilderSpeciesTextEn } from "./Species/BuilderSpeciesTextEn";

export const BuilderTextEn: BuilderText = {
  characterName: {
    label: "Character’s Name",
    default: "{{userName}}’s Character",
  },
  previous: "Prev",
  next: "Next",
  menu: BuilderMenuTextEn,
  settings: BuilderSettingsTextEn,
  className: BuilderClassNameTextEn,
  background: BuilderBackgroundTextEn,
  species: BuilderSpeciesTextEn,
  abilityScores: BuilderAbilityScoresTextEn,
  equipment: BuilderEquipmentTextEn,
  whatsNext: BuilderWhatsNextTextEn,
  characterSheet: CharacterSheetTextEn,
};
