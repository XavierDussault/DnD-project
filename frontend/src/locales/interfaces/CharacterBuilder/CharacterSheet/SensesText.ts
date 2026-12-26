import SightTypeText from "./SightTypeText";

export default interface SensesText {
  manage: string;
  senses: string;
  additionalSenses: string;
  passivePerception: string;
  passiveInvestigation: string;
  passiveInsight: string;
  sightsTypes: SightTypeText;
  feet: string;
  form: {
    customizationTitle: string;
    sourcePlaceholder: string;
    distance: string;
    scorePlaceholder: string;
    passivePerception: string;
    passiveInvestigation: string;
    passiveInsight: string;
  };
  passiveChecks: string;
  passiveChecksDescription: string;
  specialSenses: string;
  blindsightDescription: string;
  eyelessCreatures: string;
  naturallyBlindMonster: string;
  darkvisionDescription: string;
  tremorsenseDescription: string;
  tremorsenseUsage: string;
  truesightDescription: string;
}
