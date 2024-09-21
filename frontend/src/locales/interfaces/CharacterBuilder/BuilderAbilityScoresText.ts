import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

export default interface BuilderAbilityScoresText {
  explanations: ExplanationSectionText[];
  pointsTable: { title: string; scoreHeader: string; costHeader: string };
}
