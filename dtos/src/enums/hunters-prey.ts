import { ActionGrant } from "~dtos/types/action-grant";
import DescriptionText from "~dtos/utils/DescriptionText";
import { TimeUnit } from "./time-unit";

export enum HuntersPreyName {
  COLLOSSUS_SLAYER = "Collossus Slayer",
  GIANT_KILLER = "Giant Killer",
  HORDE_BREAKER = "Horde Breaker",
}

export interface HuntersPrey extends DescriptionText {
  name: HuntersPreyName;
  actionGrants: ActionGrant[];
}

export const HUNTERS_PREY: HuntersPrey[] = [
  {
    name: HuntersPreyName.COLLOSSUS_SLAYER,
    actionGrants: [
      {
        kind: "action",
        nameEn: "Colossus Slayer",
        nameFr: "Tueur de colosses",
        actionTime: TimeUnit.SPECIAL,
        shortDescriptionEn:
          "When you hit a creature with a weapon attack, the creature takes an extra 1d8 damage if it’s below its hit point maximum.",
        shortDescriptionFr:
          "Lorsque vous touchez une créature avec une attaque d'arme, elle subit 1d8 dégâts supplémentaires si ses points de vie sont inférieurs à son maximum.",
        isGranted: true,
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Your tenacity can wear down the most potent foes. When you hit a creature with a weapon attack, the creature takes an extra 1d8 damage if it’s below its hit point maximum. You can deal this extra damage only once per turn.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Votre ténacité peut épuiser les ennemis les plus redoutables. Lorsque vous touchez une créature avec une attaque d'arme, elle subit 1d8 dégâts supplémentaires si ses points de vie sont inférieurs à son maximum. Vous ne pouvez infliger ces dégâts supplémentaires qu'une seule fois par tour.",
          ],
        },
      ],
    },
  },
  {
    name: HuntersPreyName.GIANT_KILLER,
    actionGrants: [
      {
        kind: "action",
        nameEn: "Giant Killer",
        nameFr: "Tueur de géants",
        actionTime: TimeUnit.REACTION,
        shortDescriptionEn:
          "When a Large or larger creature within 5 feet of you hits or misses you with an attack, you can use your reaction to attack that creature immediately after its attack.",
        shortDescriptionFr:
          "Lorsqu'une créature de grande taille ou supérieure à moins de 5 pieds de vous vous touche ou vous rate avec une attaque, vous pouvez utiliser votre réaction pour attaquer cette créature immédiatement après son attaque.",
        isGranted: true,
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When a Large or larger creature within 5 feet of you hits or misses you with an attack, you can use your reaction to attack that creature immediately after its attack, provided that you can see the creature.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsqu'une créature de grande taille ou supérieure à moins de 5 pieds de vous vous touche ou vous rate, vous pouvez utiliser votre réaction pour attaquer cette créature immédiatement après son attaque, à condition de la voir.",
          ],
        },
      ],
    },
  },
  {
    name: HuntersPreyName.HORDE_BREAKER,
    actionGrants: [
      {
        kind: "action",
        nameEn: "Horde Breaker",
        nameFr: "Briseur de hordes",
        actionTime: TimeUnit.SPECIAL,
        shortDescriptionEn:
          "Once on each of your turns when you make a weapon attack, you can make another attack with the same weapon against a different creature that is within 5 feet of the original target and within range of your weapon.",
        shortDescriptionFr:
          "Une fois par tour, lorsque vous effectuez une attaque avec une arme, vous pouvez effectuer une autre attaque avec la même arme contre une créature différente se trouvant à 5 pieds ou moins de la cible initiale et à portée de votre arme.",
        isGranted: true,
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Once on each of your turns when you make a weapon attack, you can make another attack with the same weapon against a different creature that is within 5 feet of the original target and within range of your weapon.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Une fois par tour, lorsque vous effectuez une attaque avec une arme, vous pouvez effectuer une autre attaque avec la même arme contre une créature différente se trouvant à 5 pieds ou moins de la cible initiale et à portée de votre arme.",
          ],
        },
      ],
    },
  },
];
