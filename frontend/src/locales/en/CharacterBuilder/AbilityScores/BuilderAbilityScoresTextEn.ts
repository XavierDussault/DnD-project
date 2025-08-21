import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import { FormsTextEn } from "../../FormsTextEn";
import { AbilityGenersationMethodTextEn } from "./AbilityGenerationMethodTextEn";
import { AbilityTextEn } from "../../Character/AbilityTextEn";

export const BuilderAbilityScoresTextEn: BuilderAbilityScoresText = {
  title: "Ability Scores",
  subtitle: "Score Calculations",
  calculationParagraph:
    "Calculations, including the base scores you set above and any modifiers, are found below. You can also override any automatic calculations or modify them under each ability summary.",
  form: FormsTextEn,
  generationMethod: AbilityGenersationMethodTextEn,
  abilities: AbilityTextEn,
  pointsRemaining: "Points Remaining",
  rolledSection: {
    header: "Dice Roll Groups",
    body: {
      addGroup: "+Add Group",
      groupCount: (count: number) => `Groups: ${count}`,
      deleteGroup: "Delete group",
      confirm: "Confirm",
      resetGroup: "Reset group",
      applyAbilities: "Apply Ability Scores",
      roll: "Roll",
    },
    form: FormsTextEn,
    abilities: AbilityTextEn,
  },
  summary: {
    totalScore: "Total Score",
    modifier: "Modifier",
    baseScore: "Base Score",
    bonus: "Bonus",
    setScrore: "Set Score",
    stackingBonus: "Stacking Bonus",
    otherModifier: "Other Modifier",
    overrideScore: "Override Score",
  },
  explanations: [
    {
      title: "Determine Ability Scores",
      paragraphs: [
        {
          content: [
            "Much of what your character does in the game depends on their six abilities: <strong>Strength, Dexterity, Constitution, Intelligence, Wisdom,</strong> and <strong>Charisma</strong>. Each ability has a score, which is a number you record for use during play.",
          ],
        },
      ],
    },
    {
      title: "Generation Method",
      paragraphs: [
        {
          content: [
            "You can determine ability scores in one of three ways, chosen in the next step:",
          ],
        },
        {
          title: "Standard Array",
          content: [
            "If you want to save time or don’t like the idea of randomly determining ability scores, you can choose from a fixed list (15, 14, 13, 12, 10, 8).",
          ],
        },
        {
          title: "Manual or Random Generation",
          content: [
            "Manually enter your ability scores. If you roll to randomly determine scores, choose this option to record your results. The standard method is to roll 4d6 and drop the lowest dice roll for each score. This system is used when you select Roll in the Manual category.",
          ],
        },
        {
          title: "Point Cost",
          content: [
            "Manually enter your ability scores. If you roll to randomly determine scores, choose this option to record your results. The standard method is to roll 4d6 and drop the lowest dice roll for each score. This system is used when you select Roll in the Manual category.",
          ],
        },
      ],
    },
  ],
  pointsTable: {
    title: "Ability Score Point Costs",
    scoreHeader: "Score",
    costHeader: "Cost",
  },
};
