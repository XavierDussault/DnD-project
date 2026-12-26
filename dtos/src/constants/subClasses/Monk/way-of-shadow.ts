import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const WAY_OF_SHADOW: SubClass = {
  name: SubClassName.WAY_OF_SHADOW,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.MINOR_ILLUSION],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.SHADOW_ARTS,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Shadow Arts",
          nameFr: "Arts de l'ombre",
          actionTime: TimeUnit.ACTION,
          isGranted: true,
          shortDescriptionEn:
            "You can use your ki to cast Darkness, Darkvision, Pass without trace, or Silence, without providing material components",
          shortDescriptionFr:
            "Vous pouvez utiliser votre ki pour lancer Ténèbres, Vision dans le noir, Passage sans trace ou Silence, sans fournir de composants matériels",
          sharedResourceId: SharedResourceId.MONK_KI_POINTS,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting when you choose this tradition at 3rd level, you can use your ki to duplicate the effects of certain spells. As an action, you can spend 2 ki points to cast Darkness, Darkvision, Pass without trace, or Silence, without providing material components. Additionally, you gain the Minor Illusion cantrip if you don't already know it.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès que vous choisissez cette tradition au niveau 3, vous pouvez utiliser votre ki pour dupliquer les effets de certains sorts. Comme action, vous pouvez dépenser 2 points de ki pour lancer Ténèbres, Vision dans le noir, Passage sans trace ou Silence, sans fournir de composants matériels. De plus, vous obtenez le tourde magie Illusion mineure si vous ne le connaissez pas déjà.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SHADOW_STEPS,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Shadow Steps",
          nameFr: "Pas de l'ombre",
          actionTime: TimeUnit.BONUS_ACTION,
          isGranted: true,
          shortDescriptionEn:
            "You gain the ability to step from one shadow into another. When you are in dim light or darkness, as a bonus action you can teleport up to 60 feet to an unoccupied space you can see that is also in dim light or darkness. You then have advantage on the first melee attack you make before the end of the turn.",
          shortDescriptionFr:
            "Vous obtenez la capacité de passer d'une ombre à une autre. Dans la pénombre ou l'obscurité, comme action bonus, vous pouvez vous téléporter jusqu'à 60 pieds vers un espace libre visible, également dans la pénombre ou l'obscurité. Vous bénéficiez alors d'un avantage lors de votre première attaque au corps à corps avant la fin du tour.",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, you gain the ability to step from one shadow into another. When you are in dim light or darkness, as a bonus action you can teleport up to 60 feet to an unoccupied space you can see that is also in dim light or darkness. You then have advantage on the first melee attack you make before the end of the turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, vous obtenez la capacité de passer d'une ombre à une autre. Dans la pénombre ou l'obscurité, comme action bonus, vous pouvez vous téléporter jusqu'à 60 pieds vers un espace libre visible, également dans la pénombre ou l'obscurité. Vous bénéficiez alors d'un avantage lors de votre première attaque au corps à corps avant la fin du tour.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.CLOAK_OF_SHADOWS,
      levels: [11],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Cloak of Shadows",
          nameFr: "Linceul d'ombres",
          actionTime: TimeUnit.BONUS_ACTION,
          isGranted: true,
          shortDescriptionEn:
            "You can use your action to become invisible. You remain invisible until you make an attack, cast a spell, or are in an area of bright light.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour devenir invisible. Vous restez invisible jusqu'à ce que vous effectuiez une attaque, lanciez un sort ou vous trouviez dans une zone de forte luminosité.",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 11th level, you have learned to become one with the shadows. When you are in an area of dim light or darkness, you can use your action to become invisible. You remain invisible until you make an attack, cast a spell, or are in an area of bright light.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 11, vous avez appris à ne faire qu'un avec les ombres. Dans une zone de faible luminosité ou d'obscurité, vous pouvez utiliser votre action pour devenir invisible. Vous restez invisible jusqu'à ce que vous effectuiez une attaque, lanciez un sort ou vous trouviez dans une zone de forte luminosité.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.OPPORTUNIST,
      levels: [17],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Opportunist",
          nameFr: "Opportuniste",
          actionTime: TimeUnit.REACTION,
          isGranted: true,
          shortDescriptionEn:
            "You can exploit a creature's momentary distraction when it is hit by an attack. Whenever a creature within 5 feet of you is hit by an attack made by a creature other than you, you can use your reaction to make a melee attack against that creature.",
          shortDescriptionFr:
            "Vous pouvez exploiter la distraction momentanée d'une créature lorsqu'elle est touchée par une attaque. Lorsqu'une créature à moins de 5 pieds de vous est touchée par une attaque d'une autre créature, vous pouvez utiliser votre réaction pour effectuer une attaque au corps à corps contre cette créature.",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 17th level, you can exploit a creature's momentary distraction when it is hit by an attack. Whenever a creature within 5 feet of you is hit by an attack made by a creature other than you, you can use your reaction to make a melee attack against that creature.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, vous pouvez exploiter la distraction momentanée d'une créature lorsqu'elle est touchée par une attaque. Lorsqu'une créature à moins de 5 pieds de vous est touchée par une attaque d'une autre créature, vous pouvez utiliser votre réaction pour effectuer une attaque au corps à corps contre cette créature.",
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
          "Monks of the Way of Shadow follow a tradition that values stealth and subterfuge. These monks might be called ninjas or shadowdancers, and they serve as spies and assassins. Sometimes the members of a ninja monastery are family members, forming a clan sworn to secrecy about their arts and missions. Other monasteries are more like thieves' guilds, hiring out their services to nobles, rich merchants, or anyone else who can pay their fees. Regardless of their methods, the heads of these monasteries expect the unquestioning obedience of their students.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les moines de la Voie de l'Ombre suivent une tradition qui valorise la discrétion et le subterfuge. Appelés ninjas ou danseurs de l'ombre, ces moines servent d'espions et d'assassins. Il arrive que les membres d'un monastère ninja soient des membres de la famille, formant un clan tenu au secret sur ses arts et ses missions. D'autres monastères ressemblent davantage à des guildes de voleurs, louant leurs services à des nobles, de riches marchands ou à quiconque peut payer leurs honoraires. Quelles que soient leurs méthodes, les chefs de ces monastères attendent de leurs disciples une obéissance aveugle.",
        ],
      },
    ],
  },
};
