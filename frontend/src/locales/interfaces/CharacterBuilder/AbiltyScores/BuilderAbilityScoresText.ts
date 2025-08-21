import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import FormsText from "../../FormsText";
import AbilityGenerationMethodText from "./AbilityGenerationMethodText";
import AbilityText from "../../Character/AbilityText";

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
  summary: {
    totalScore: string;
    modifier: string;
    baseScore: string;
    bonus: string;
    setScrore: string;
    stackingBonus: string;
    otherModifier: string;
    overrideScore: string;
  };
  explanations: ExplanationSectionText[];
  pointsTable: { title: string; scoreHeader: string; costHeader: string };
}
