import ConditionText from "./ConditionText";

export default interface ConditionsText {
  conditions: string;
  noConditions: string;
  conditionNames: ConditionText;
  exhaustion: string;
  level: string;
  conditionDescription: (condition: string) => string;
  exhaustionDescription: {
    cause: string;
    additionalEffects: string;
    stackingEffects: string;
    recovery: string;
    longRest: string;
    removeAllExhaustion: string;
    table: {
      applied: string;
      level: string;
      effect: string;
      1: string;
      2: string;
      3: string;
      4: string;
      5: string;
      6: string;
    };
  };
}
