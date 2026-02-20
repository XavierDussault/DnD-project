import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import SpecieModalText from "./SpecieModalText";
import LanguageText from "../../Character/LanguageText";
import SkillsText from "../../Character/SkillsText";
import ToolsText from "../Equipment/ToolsText";
import DragonColorText from "./DragonColorText";
import SpeciesNameText from "./SpeciesNameText";
import SpeciesFeatureNameText from "./SpeciesFeatureNameText";
import AbilityText from "../../Character/AbilityText";
import FeatText from "../../Character/FeatText";
import DamageTypeText from "../../Character/DamageTypeText";
import SpellText from "../../Character/SpellText";
import ManeuverText from "../../Character/ManeuverText";

export default interface BuilderSpeciesText {
  chooseTitle: string;
  changeTitle: string;
  changeSpecies: string;
  coreRules: string;
  legacy: string;
  otherSource: string;
  expendedRules: string;
  speciesChangeSuccess: string;
  tabs: { speciesTraits: string; originManager: string };
  specieModal: SpecieModalText;
  abilityScores: AbilityText;
  species: SpeciesNameText;
  features: SpeciesFeatureNameText;
  skills: SkillsText;
  feats: FeatText;
  damageType: DamageTypeText;
  tools: ToolsText;
  languages: LanguageText;
  dragonColor: DragonColorText;
  maneuver: ManeuverText;
  spell: SpellText;
  explanations: ExplanationSectionText[];
}
