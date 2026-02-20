import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import { ActionTextEn } from "../../ActionTextEn";

export const ManageHpModalTextEn: ManageHpModalText = {
  title: "Manage Hit Points",
  maxHitPoints: "Maximum Hit Points",
  form: {
    fixedHp: "Fixed HP",
    rolledHp: "Rolled Hp",
    hpModifier: "HP Modifier",
    overrideHp: "Override HP",
  },
  description: {
    hitDice: "Hit Dice",
    potentialValues: {
      header: "Potential Values",
      totalFixed: "Total Fixed Value HP",
      totalAverage: "Total Average HP",
      totalPossible: "Total Possible HP",
    },
  },
  hpUpdated: "HP updated",
  explanation: {
    paragraphs: [
      {
        title: "Max Hit Points",
        content: [
          "Your hit point maximum is determined by the number you roll for your hit dice each level or a fixed value determined by your hit dice and your Constitution modifier",
        ],
      },
      {
        title: "Bonus Hit Points",
        content: [
          "Use this field to record any miscellaneous bonus hit points you want to add to your normal hit point maximum. These hit points are different from temporary hit points, which you can add on your character sheet during play.",
        ],
      },
      {
        title: "Override Hit Points",
        content: [
          "Use this field to override your typical hit point maximum. The number you enter here will display as your hit point maximum on your character sheet.",
        ],
      },
    ],
  },
  buttons: {
    cancelButton: ActionTextEn.cancel,
    confirmButton: ActionTextEn.save,
  },
};
