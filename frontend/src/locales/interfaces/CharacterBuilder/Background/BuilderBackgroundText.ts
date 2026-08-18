import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import AlignmentText from "../../Character/AlignmentText";
import LanguageText from "../../Character/LanguageText";
import LifestyleText from "../../Character/LifestyleText";
import SkillNameText from "../../Character/SkillNameText";
import FormsText from "../../FormsText";
import ModalPreviewText from "../../Modals/ModalPreviewText";
import ToolsText from "../Equipment/ToolsText";
import BackgroundFeatureNameText from "./BackgroundFeatureNameText";
import BackgroundNameText from "./BackgroundNameText";
import CharacteristicsText from "./CharacteristicsText";
import NoteText from "./NoteText";

export default interface BuilderBackgroundText extends ModalPreviewText {
  title: string;
  select: FormsText;
  skillSection: { header: string; values: SkillNameText };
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
  skills: SkillNameText;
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
