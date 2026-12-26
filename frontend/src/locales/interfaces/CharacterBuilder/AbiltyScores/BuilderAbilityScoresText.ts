import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import AbilityText from "../../Character/AbilityText";
import FormsText from "../../FormsText";
import AbilityGenerationMethodText from "./AbilityGenerationMethodText";
import AbilityScoreSummaryText from "./AbilityScoreSummaryText";

export default interface BuilderAbilityScoresText {
  title: string;
  subtitle: string;
  calculationParagraph: string;
  form: FormsText;
  generationMethod: AbilityGenerationMethodText;
  abilities: AbilityText;
  pointsRemaining: string;
  rolledSection: {
    header: string;
    body: {
      addGroup: string;
      groupCount: (count: number) => string;
      deleteGroup: string;
      confirm: string;
      resetGroup: string;
      applyAbilities: string;
      roll: string;
    };
    form: FormsText;
    abilities: AbilityText;
  };
  summary: AbilityScoreSummaryText;
  explanations: ExplanationSectionText[];
  pointsTable: { title: string; scoreHeader: string; costHeader: string };
}
