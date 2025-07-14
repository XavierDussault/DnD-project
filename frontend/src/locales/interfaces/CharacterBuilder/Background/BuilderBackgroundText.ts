import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import AlignmentText from "../../Character/AlignmentText";
import LanguageText from "../../Character/LanguageText";
import LifestyleText from "../../Character/LifestyleText";
import SkillsText from "../../Character/SkillsText";
import ToolsText from "../../Character/ToolsText";
import FormsText from "../../FormsText";
import BackgroundFeatureNameText from "./BackgroundFeatureNameText";
import BackgroundNameText from "./BackgroundNameText";
import CharacteristicsText from "./CharacteristicsText";
import NoteText from "./NoteText";

export default interface BuilderBackgroundText {
  title: string;
  select: FormsText;
  skillSection: { header: string; values: SkillsText };
  toolSection: { header: string; values: ToolsText };
  language: string;
  feature: string;
  suggestedCharacteristics: string;
  details: string;
  physical: string;
  personnalCharacteristics: string;
  notes: {
    title: string;
  } & NoteText;
  characteristics: CharacteristicsText;
  add: string;
  edit: string;
  random: string;
  backgroundFeature: BackgroundFeatureNameText;
  background: BackgroundNameText;
  skills: SkillsText;
  tools: ToolsText;
  languages: LanguageText;
  alignment: AlignmentText;
  lifestyle: LifestyleText;
  buttons: { cancelButton: string; confirmButton: string };
  textAreaPlaceHolder: (value: string) => string;
  characteristicDescriptions: {
    personality: string;
    ideals: string;
    bonds: string;
    flaws: string;
  };
  notesDescriptions: NoteText;
  suggestions: string;
  explanations: ExplanationSectionText[];
}
