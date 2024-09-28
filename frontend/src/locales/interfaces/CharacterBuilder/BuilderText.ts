import BuilderAbilityScoresText from "./BuilderAbilityScoresText";
import BuilderBackgroundText from "./BuilderBackgroundText";
import BuilderClassNameText from "./ClassName/BuilderClassNameText";
import BuilderEquipmentText from "./BuilderEquipmentText";
import BuilderHomeText from "./BuilderHomeText";
import BuilderMenuText from "./BuilderMenuText";
import BuilderSpeciesText from "./BuilderSpeciesText";

export default interface BuilderText {
  characterName: { label: string; default: string };
  previous: string;
  next: string;
  menu: BuilderMenuText;
  home: BuilderHomeText;
  className: BuilderClassNameText;
  background: BuilderBackgroundText;
  species: BuilderSpeciesText;
  "ability-scores": BuilderAbilityScoresText;
  equipment: BuilderEquipmentText;
}
