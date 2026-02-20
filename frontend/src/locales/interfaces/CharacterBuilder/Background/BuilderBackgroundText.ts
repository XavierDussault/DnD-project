import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import AlignmentText from "../../Character/AlignmentText";
import LanguageText from "../../Character/LanguageText";
import LifestyleText from "../../Character/LifestyleText";
import SkillsText from "../../Character/SkillsText";
import ToolsText from "../Equipment/ToolsText";
import FormsText from "../../FormsText";
import BackgroundFeatureNameText from "./BackgroundFeatureNameText";
import BackgroundNameText from "./BackgroundNameText";
import CharacteristicsText from "./CharacteristicsText";
import NoteText from "./NoteText";
import ModalPreviewText from "../../Modals/ModalPreviewText";

export default interface BuilderBackgroundText extends ModalPreviewText {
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
  characteristicsUpdated: string;
  notesUpdated: string;
  explanations: ExplanationSectionText[];
}
