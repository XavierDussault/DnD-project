import { ActionGrant } from "~dtos/types/action-grant";
import DescriptionText from "~dtos/utils/DescriptionText";
import { TimeUnit } from "./time-unit";

export enum MultiAttackName {
  VOLLEY = "Volley",
  WHIRLWIND_ATTACK = "Whirlwind Attack",
}

export interface MultiAttack extends DescriptionText {
  name: MultiAttackName;
  actionGrants: ActionGrant[];
}

export const MULTIATTACKS: MultiAttack[] = [
  {
    name: MultiAttackName.VOLLEY,
    actionGrants: [
      {
        kind: "action",
        nameEn: "Volley",
        nameFr: "Volée",
        actionTime: TimeUnit.ACTION,
        shortDescriptionEn:
          "You can use your action to make a ranged attack against any number of creatures within 10 feet of a point you can see within your weapon’s range. You must have ammunition for each target, as normal, and you make a separate attack roll for each target.",
        shortDescriptionFr:
          "Vous pouvez utiliser votre action pour effectuer une attaque à distance contre n'importe quel nombre de créatures dans un rayon de 10 pieds autour d'un point visible à portée de votre arme. Vous devez avoir des munitions pour chaque cible, comme d'habitude, et effectuer un jet d'attaque distinct pour chaque cible.",
        isGranted: true,
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You can use your action to make a ranged attack against any number of creatures within 10 feet of a point you can see within your weapon’s range. You must have ammunition for each target, as normal, and you make a separate attack roll for each target.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous pouvez utiliser votre action pour effectuer une attaque à distance contre n'importe quel nombre de créatures dans un rayon de 10 pieds autour d'un point visible à portée de votre arme. Vous devez avoir des munitions pour chaque cible, comme d'habitude, et effectuer un jet d'attaque distinct pour chaque cible.",
          ],
        },
      ],
    },
  },
  {
    name: MultiAttackName.WHIRLWIND_ATTACK,
    actionGrants: [
      {
        kind: "action",
        nameEn: "Whirlwind Attack",
        nameFr: "Attaque tourbillonnante",
        actionTime: TimeUnit.ACTION,
        shortDescriptionEn:
          "You can use your action to make melee attacks against any number of creatures within 5 feet of you, with a separate attack roll for each target.",
        shortDescriptionFr:
          "Vous pouvez utiliser votre action pour effectuer des attaques au corps à corps contre n'importe quelle créature dans un rayon de 5 pieds autour de vous, avec un jet d'attaque distinct pour chaque cible.",
        isGranted: true,
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You can use your action to make melee attacks against any number of creatures within 5 feet of you, with a separate attack roll for each target.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous pouvez utiliser votre action pour effectuer des attaques au corps à corps contre n'importe quelle créature dans un rayon de 5 pieds autour de vous, avec un jet d'attaque distinct pour chaque cible.",
          ],
        },
      ],
    },
  },
];
