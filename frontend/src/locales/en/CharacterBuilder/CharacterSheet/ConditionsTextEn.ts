import ConditionsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ConditionsText";
import { ConditionTextEn } from "./ConditionTextEn";

export const ConditionsTextEn: ConditionsText = {
  conditions: "Conditions",
  noConditions: "No Active Conditions",
  conditionNames: ConditionTextEn,
  exhaustion: "Exhaustion",
  level: "Level",
  conditionDescription: (condition: string) =>
    `While you have the ${condition} condition, you experience the following effects:`,
  exhaustionDescription: {
    cause:
      "Some special abilities and environmental hazards, such as starvation and the long-term effects of freezing or scorching temperatures, can lead to a special condition called exhaustion. Exhaustion is measured in six levels. An effect can give a creature one or more levels of exhaustion, as specified in the effect's description.",
    additionalEffects:
      "If an already exhausted creature suffers another effect that causes exhaustion, its current level of exhaustion increases by the amount specified in the effect's description.",
    stackingEffects:
      "A creature suffers the effect of its current level of exhaustion as well as all lower levels. For example, a creature suffering level 2 exhaustion has its speed halved and has disadvantage on ability checks.",
    recovery:
      "An effect that removes exhaustion reduces its level as specified in the effect's description, with all exhaustion effects ending if a creature's exhaustion level is reduced below 1.",
    longRest:
      " Finishing a long rest reduces a creature's exhaustion level by 1, provided that the creature has also ingested some food and drink. Also, being raised from the dead reduces a creature's exhaustion level by 1.",
    removeAllExhaustion: "Remove All Exhaustion",
    table: {
      applied: "Applied",
      level: "Level",
      effect: "Effect",
      1: "Disadvantage on ability checks",
      2: "Speed halved",
      3: "Disadvantage on attack rolls and saving throws",
      4: "Hit point maximum halved",
      5: "Speed reduced to 0",
      6: "Remove All Exhaustion",
    },
  },
};
