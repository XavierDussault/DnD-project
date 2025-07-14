import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import SpecieModalText from "./SpecieModalText";
import LanguageText from "../../Character/LanguageText";
import SkillsText from "../../Character/SkillsText";
import ToolsText from "../../Character/ToolsText";
import DragonColorText from "./DragonColorText";
import SpeciesNameText from "./SpeciesNameText";
import SpeciesFeatureNameText from "./SpeciesFeatureNameText";

export default interface BuilderSpeciesText {
  chooseTitle: string;
  changeTitle: string;
  changeSpecies: string;
  coreRules: string;
  legacy: string;
  otherSource: string;
  expendedRules: string;
  tabs: { speciesTraits: string; originManager: string };
  specieModal: SpecieModalText;
  species: SpeciesNameText;
  features: SpeciesFeatureNameText;
  skills: SkillsText;
  tools: ToolsText;
  languages: LanguageText;
  dragonColor: DragonColorText;
  explanations: ExplanationSectionText[];
}
