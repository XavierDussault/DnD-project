import ExplanationSectionText from "../ExplanationSectionText";

export default interface BuilderAbilityScoresText {
  explanations: ExplanationSectionText[];
  pointsTable: { title: string; scoreHeader: string; costHeader: string };
}
