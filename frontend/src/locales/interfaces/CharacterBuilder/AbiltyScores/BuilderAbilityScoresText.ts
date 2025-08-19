import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import FormsText from "../../FormsText";
import AbilityGenerationMethodText from "./AbilityGenerationMethodText";

export default interface BuilderAbilityScoresText {
  title: string;
  subtitle: string;
  calculationParagraph: string;
  form: FormsText;
  generationMethod: AbilityGenerationMethodText;
  explanations: ExplanationSectionText[];
  pointsTable: { title: string; scoreHeader: string; costHeader: string };
}
