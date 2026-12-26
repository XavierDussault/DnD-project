import BuilderAbilityScoresText from "./AbiltyScores/BuilderAbilityScoresText";
import BuilderBackgroundText from "./Background/BuilderBackgroundText";
import BuilderClassNameText from "./ClassName/BuilderClassNameText";
import BuilderEquipmentText from "./Equipment/BuilderEquipmentText";
import BuilderSettingsText from "./BuilderHomeText";
import BuilderMenuText from "./BuilderMenuText";
import BuilderSpeciesText from "./Species/BuilderSpeciesText";
import BuilderWhatsNextText from "./BuilderWhatsNextText";
import CharacterSheetText from "./CharacterSheet/CharacterSheetText";

export default interface BuilderText {
  characterName: { label: string; default: string };
  previous: string;
  next: string;
  menu: BuilderMenuText;
  settings: BuilderSettingsText;
  className: BuilderClassNameText;
  background: BuilderBackgroundText;
  species: BuilderSpeciesText;
  abilityScores: BuilderAbilityScoresText;
  equipment: BuilderEquipmentText;
  whatsNext: BuilderWhatsNextText;
  characterSheet: CharacterSheetText;
}
