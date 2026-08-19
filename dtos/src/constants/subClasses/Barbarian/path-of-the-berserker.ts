import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const PATH_OF_THE_BERSERKER: SubClass = {
  name: SubClassName.PATH_OF_THE_BERSERKER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.FRENZY,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Frenzy",
          nameFr: "Frénésie",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "While raging, you can make a single melee weapon attack as a bonus action on each of your turns.",
          shortDescriptionFr:
            "Pendant que vous êtes en rage, vous pouvez effectuer une seule attaque au corps à corps en tant qu'action bonus à chacun de vos tours.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting when you choose this path at 3rd level, you can go into a frenzy when you rage. If you do so, for the duration of your rage you can make a single melee weapon attack as a bonus action on each of your turns after this one. When your rage ends, you suffer one level of exhaustion.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès que vous choisissez cette voie au niveau 3, vous pouvez entrer en frénésie lorsque vous êtes enragé. Dans ce cas, pendant toute la durée de votre rage, vous pouvez effectuer une attaque au corps à corps unique en tant qu'action bonus à chacun de vos tours suivants. Lorsque votre rage prend fin, vous subissez un niveau d'épuisement.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MINDLESS_RAGE,
      levels: [6],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 6th level, you can't be charmed or frightened while raging. If you are charmed or frightened when you enter your rage, the effect is suspended for the duration of the rage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous ne pouvez pas être charmé ou effrayé pendant votre rage. Si vous êtes charmé ou effrayé au moment de votre rage, l'effet est suspendu pendant toute la durée de celle-ci.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.INTIMIDATING_PRESENCE,
      levels: [10],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Intimidating Presence",
          nameFr: "Présence intimidante",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to frighten someone with your menacing presence.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour effrayer quelqu'un par votre présence menaçante.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 10th level, you can use your action to frighten someone with your menacing presence. When you do so, choose one creature that you can see within 30 feet of you. If the creature can see or hear you, it must succeed on a Wisdom saving throw (DC equal to 8 + your proficiency bonus + your Charisma modifier) or be frightened of you until the end of your next turn. On subsequent turns, you can use your action to extend the duration of this effect on the frightened creature until the end of your next turn. This effect ends if the creature ends its turn out of line of sight or more than 60 feet away from you.",
              "If the creature succeeds on its saving throw, you can't use this feature on that creature again for 24 hours.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous pouvez utiliser votre action pour effrayer quelqu'un par votre présence menaçante. Pour ce faire, choisissez une créature visible à 30 pieds ou moins de vous. Si la créature vous voit ou vous entend, elle doit réussir un jet de sauvegarde de Sagesse (DC égal à 8 + votre bonus de maîtrise + votre modificateur de Charisme) ou être effrayée par vous jusqu'à la fin de votre prochain tour. Lors des tours suivants, vous pouvez utiliser votre action pour prolonger la durée de cet effet sur la créature effrayée jusqu'à la fin de votre prochain tour. Cet effet prend fin si la créature termine son tour hors de votre ligne de vue ou à plus de 60 pieds de vous.",
              "Si la créature réussit son jet de sauvegarde, vous ne pouvez plus utiliser cette capacité sur elle pendant 24 heures.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.RETALIATION,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Retaliation",
          nameFr: "Représailles",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When you take damage from a creature that is within 5 feet of you, you can use your reaction to make a melee weapon attack against that creature.",
          shortDescriptionFr:
            "Lorsque vous subissez des dégâts d'une créature qui se trouve à moins de 5 pieds de vous, vous pouvez utiliser votre réaction pour effectuer une attaque d'arme de mêlée contre cette créature.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, when you take damage from a creature that is within 5 feet of you, you can use your reaction to make a melee weapon attack against that creature.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, lorsque vous subissez des dégâts d'une créature qui se trouve à moins de 5 pieds de vous, vous pouvez utiliser votre réaction pour effectuer une attaque d'arme de mêlée contre cette créature.",
            ],
          },
        ],
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For some barbarians, rage is a means to an end – that end being violence. The Path of the Berserker is a path of untrammeled fury, slick with blood. As you enter the berserker's rage, you thrill in the chaos of battle, heedless of your own health or well-being.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pour certains barbares, la rage est un moyen d'atteindre une fin, la violence. La Voie du Berserker est une voie de fureur débridée, imprégnée de sang. En pénétrant dans la rage du Berserker, vous vibrez au cœur du chaos du combat, sans vous soucier de votre santé ni de votre bien-être.",
        ],
      },
    ],
  },
};
