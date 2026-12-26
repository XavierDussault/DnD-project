import AlignmentText from "../../Character/AlignmentText";
import SizeText from "../../Character/SizeText";
import SkillNameText from "../../Character/SkillNameText";
import FormsText from "../../FormsText";
import BackgroundFeatureNameText from "../Background/BackgroundFeatureNameText";
import BackgroundNameText from "../Background/BackgroundNameText";
import CharacteristicsText from "../Background/CharacteristicsText";
import TraitText from "../Background/TraitText";
import ToolsText from "../Equipment/ToolsText";

export default interface CharacterBackgroundText {
  background: string;
  all: string;
  sections: {
    background: string;
    characteristics: string;
    appearance: string;
  };
  backgroundSection: {
    names: BackgroundNameText;
    feature: string;
    featureNames: BackgroundFeatureNameText;
    noBackgroundFeature: string;
    suggestedCharacteristics: string;
    skills: SkillNameText;
    tools: ToolsText;
    noChoiceMade: string;
    addAction: string;
    random: string;
    characteristicsUpdated: string;
    traits: TraitText;
  };
  characteristicsSection: {
    size: string;
    alignments: AlignmentText;
    sizes: SizeText;
    characteristicsAndDetails: string;
    lifestyle: string;
    select: FormsText;
    add: string;
    characteristicsUpdated: string;
    suggestions: string;
    textAreaPlaceHolder: (value: string) => string;
    characteristicDescriptions: TraitText;
    addAction: string;
    random: string;
    chooseBackground: string;
  } & CharacteristicsText;
  addAppearance: string;
  appearanceUpdated: string;
  textAreaPlaceHolder: string;
}
