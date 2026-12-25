import RestText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/RestText";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { DamageTypeTextEn } from "../../Character/DamageTypeTextEn";

export const RestTextEn: RestText = {
  shortLabel: "Short Rest",
  longLabel: "Long Rest",
  confirm: "Confirm",
  recover: "Recover",
  short: {
    title: "Short Rest",
    description:
      "A short rest is at least 1 hour of downtime, during which you do nothing more strenuous than eating, drinking, reading, or tending to your wounds.",
    hitDie: "Hit Die: {value}",
    total: "Total: {value}",
    healing: "Hit points recovered",
    roll: "Roll",
    takeRest: "Take Short Rest",
    reset: "Reset",
    damageTypes: DamageTypeTextEn,
  },
  long: {
    title: "Long Rest",
    description: [
      "A Long Rest is at least 8 hours of extended downtime. You sleep for at least 6 hours and perform no more than 2 hours of light activity, such as reading, talking, eating, or standing watch.",
      "While asleep, you have the Unconscious condition. After you finish a Long Rest, you must wait at least 16 hours before starting another one.",
    ],
    hitPoints: "All Hit Points",
    hitDice: "All spent Hit Dice",
    spellSlots: "Spell Slots",
    pactMagicSlots: "Pact Magic Slots",
    takeRest: "Take Long Rest",
    cannotStart: "You must have at least 1 hit point to start a Long Rest.",
    benefitsDescription: {
      paragraphs: [
        {
          content: [
            "<strong>Benefits of the Rest.</strong> To start a Long Rest, you must have at least 1 HP. When you finish the rest, you gain the following benefits:",
            createUnorderedListDescription([
              "You regain all lost HP and all spent Hit Point Dice. If your HP maximum was reduced, it returns to normal.",
              "If any of your ability scores were reduced, they return to normal.",
              "If you have the Exhaustion condition, its level decreases by 1.",
              "If you have a feature that is recharged by a Long Rest, it recharges in the way specified in its description.",
            ]),
          ],
        },
      ],
    },
    interruptionsDescription: {
      paragraphs: [
        {
          content: [
            "<strong>Interrupting the Rest.</strong> A Long Rest is stopped by the following interruptions:",
            createUnorderedListDescription([
              "Rolling Initiative",
              "Casting a spell other than a cantrip",
              "Taking any damage",
              "1 hour of walking or other physical exertion",
            ]),
            "If you rested for at least 1 hour before the interruption, you gain the benefits of a Short Rest.",
            "You can resume a Long Rest immediately after an interruption. If you do, the rest requires 1 additional hour per interruption to finish.",
          ],
        },
      ],
    },
  },
};
