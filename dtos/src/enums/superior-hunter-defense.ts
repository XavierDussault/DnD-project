import { ActionGrant } from "~dtos/types/action-grant";
import DescriptionText from "~dtos/utils/DescriptionText";
import { TimeUnit } from "./time-unit";

export enum SuperiorHunterDefenseName {
  EVASION = "Evasion",
  STAND_AGAINST_THE_TIDE = "Stand Against the Tide",
  UNCANNY_DODGE = "Uncanny Dodge",
}

export interface HuntersPrey extends DescriptionText {
  name: SuperiorHunterDefenseName;
  actionGrants?: ActionGrant[];
}

export const SUPERIOR_HUNTER_DEFENSES: HuntersPrey[] = [
  {
    name: SuperiorHunterDefenseName.EVASION,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When you are subjected to an effect, such as a red dragon’s fiery breath or a lightning bolt spell, that allows you to make a Dexterity saving throw to take only half damage, you instead take no damage if you succeed on a saving throw, and only half damage if you fail.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsque vous êtes soumis à un effet, comme le souffle ardent d'un dragon rouge ou un sort d'éclair, qui vous permet d'effectuer un jet de sauvegarde de Dextérité pour ne subir que la moitié des dégâts, vous ne subissez aucun dégât en cas de réussite, et seulement la moitié des dégâts en cas d'échec.",
          ],
        },
      ],
    },
  },
  {
    name: SuperiorHunterDefenseName.STAND_AGAINST_THE_TIDE,
    actionGrants: [
      {
        kind: "action",
        nameEn: "Stand Against the Tide",
        nameFr: "Retour de bâton",
        actionTime: TimeUnit.REACTION,
        shortDescriptionEn:
          "When a hostile creature misses you with a melee attack, you can use your reaction to force that creature to repeat the same attack against another creature (other than itself) of your choice.",
        shortDescriptionFr:
          "Lorsqu'une créature hostile vous rate au corps à corps, vous pouvez utiliser votre réaction pour la forcer à réitérer la même attaque contre une autre créature (autre qu'elle-même) de votre choix.",
        isGranted: true,
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When a hostile creature misses you with a melee attack, you can use your reaction to force that creature to repeat the same attack against another creature (other than itself) of your choice.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsqu'une créature hostile vous rate au corps à corps, vous pouvez utiliser votre réaction pour la forcer à réitérer la même attaque contre une autre créature (autre qu'elle-même) de votre choix.",
          ],
        },
      ],
    },
  },
  {
    name: SuperiorHunterDefenseName.UNCANNY_DODGE,
    actionGrants: [
      {
        kind: "action",
        nameEn: "Uncanny Dodge",
        nameFr: "Esquive instinctive",
        actionTime: TimeUnit.REACTION,
        shortDescriptionEn:
          "When an attacker that you can see hits you with an attack, you can use your reaction to halve the attack’s damage against you.",
        shortDescriptionFr:
          "Lorsqu'un attaquant visible vous attaque, vous pouvez utiliser votre réaction pour diviser par deux les dégâts de l'attaque.",
        isGranted: true,
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When an attacker that you can see hits you with an attack, you can use your reaction to halve the attack’s damage against you.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsqu'un attaquant visible vous attaque, vous pouvez utiliser votre réaction pour diviser par deux les dégâts de l'attaque.",
          ],
        },
      ],
    },
  },
];
