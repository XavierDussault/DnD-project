import { OptionEffects } from "~dtos/types/feature-effects.type";
import DescriptionText from "~dtos/utils/DescriptionText";
import { Condition } from "./conditions";

export enum DefensiveTacticsName {
  ESCAPE_THE_HORDE = "Escape the Horde",
  MULTIATTACK_DEFENSE = "Multiattack Defense",
  STEEL_WILL = "Steel Will",
}

export interface DefensiveTactic extends DescriptionText, OptionEffects {
  name: DefensiveTacticsName;
}

export const DEFENSE_TACTICS: DefensiveTactic[] = [
  {
    name: DefensiveTacticsName.ESCAPE_THE_HORDE,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Opportunity attacks against you are made with disadvantage.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Les attaques d'opportunité contre vous sont désavantagées.",
          ],
        },
      ],
    },
  },
  {
    name: DefensiveTacticsName.MULTIATTACK_DEFENSE,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When a creature hits you with an attack, you gain a +4 bonus to AC against all subsequent attacks made by that creature for the rest of the turn.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsqu'une créature vous touche, vous gagnez un bonus de +4 à la CA contre toutes les attaques suivantes de cette créature jusqu'à la fin du tour.",
          ],
        },
      ],
    },
  },
  {
    name: DefensiveTacticsName.STEEL_WILL,
    conditionAdvantage: [
      {
        name: Condition.FRIGHTENED,
        en: "against being frightened",
        fr: "contre la terreur",
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You have advantage on saving throws against being frightened.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un avantage aux jets de sauvegarde contre la peur.",
          ],
        },
      ],
    },
  },
];
