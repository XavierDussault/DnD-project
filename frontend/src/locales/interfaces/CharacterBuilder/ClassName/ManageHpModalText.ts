import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

export default interface ManageHpModalText {
  title: string;
  maxHitPoints: string;
  form: {
    fixedHp: string;
    rolledHp: string;
    hpModifier: string;
    overrideHp: string;
  };
  description: {
    hitDice: string;
    potentialValues: {
      header: string;
      totalFixed: string;
      totalAverage: string;
      totalPossible: string;
    };
  };
  hpUpdated: string;
  explanation: ExplanationSectionText;
  buttons: { cancelButton: string; confirmButton: string };
}
