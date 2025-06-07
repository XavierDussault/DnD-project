import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import FormsText from "../FormsText";
import SkillsText from "../Character/SkillsText";
import BackgroundFeatureNameText from "./Background/BackgroundFeatureNameText";
import NoteText from "./Background/NoteText";
import CharacteristicsText from "./Background/CharacteristicsText";

export default interface BuilderBackgroundText {
  title: string;
  select: FormsText;
  explanations: ExplanationSectionText[];
  skills: { header: string; values: SkillsText };
  tools: string;
  language: string;
  feature: {
    names: BackgroundFeatureNameText;
    subtitle: string;
  };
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
}
