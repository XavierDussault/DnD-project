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
      "A long rest is a period of extended downtime, at least 8 hours long, during which you sleep for at least 6 hours and perform no more than 2 hours of light activity, such as reading, talking, eating, or standing watch.",
      "You can't benefit from more than one long rest in a 24-hour period.",
    ],
    hitPoints: "All Hit Points",
    hitDice: "Up to half your total Hit Dice",
    spellSlots: "Spell Slots",
    pactMagicSlots: "Pact Magic Slots",
    takeRest: "Take Long Rest",
    cannotStart: "You must have at least 1 hit point to start a long rest.",
    benefitsDescription: {
      paragraphs: [
        {
          content: [
            "<strong>Benefits of the Rest.</strong> You must have at least 1 hit point at the start of the rest to gain its benefits. At the end of a long rest:",
            createUnorderedListDescription([
              "You regain all lost hit points.",
              "You regain spent Hit Dice, up to a number of dice equal to half of your total number of them (minimum of one die).",
              "Your exhaustion level is reduced by 1, provided that you have also ingested some food and drink.",
              "You lose any temporary hit points you have.",
              "You regain your expended spell slots and the features that recharge after a long rest.",
            ]),
          ],
        },
      ],
    },
    interruptionsDescription: {
      paragraphs: [
        {
          content: [
            "<strong>Interrupting the Rest.</strong> If the rest is interrupted by a period of strenuous activity (at least 1 hour of walking, fighting, casting spells, or similar adventuring activity), you must begin the rest again to gain any benefit from it.",
          ],
        },
      ],
    },
  },
};
