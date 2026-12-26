import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const CIRCLE_OF_THE_MOON: SubClass = {
  name: SubClassName.CIRCLE_OF_THE_MOON,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    { level: 14, action: "learn", spells: [SpellName.ALTER_SELF] },
  ],
  features: [
    {
      name: SubClassFeatureName.COMBAT_WILD_SHAPE,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Combat Wild Shape",
          nameFr: "Forme Sauvage de Combat",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You can use your Wild Shape on your turn as a bonus action, rather than as an action. Additionally, while you are transformed by Wild Shape, you can use a bonus action to expend one spell slot to regain 1d8 hit points per level of the spell slot expended.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre Forme Sauvage pendant votre tour en tant qu'action bonus, plutôt qu'en tant qu'action. De plus, lorsque vous êtes transformé par Forme Sauvage, vous pouvez utiliser une action bonus pour dépenser un emplacement de sort afin de récupérer 1d8 points de vie par niveau de l'emplacement de sort dépensé.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this circle at 2nd level, you gain the ability to use Wild Shape on your turn as a bonus action, rather than as an action.",
              "Additionally, while you are transformed by Wild Shape, you can use a bonus action to expend one spell slot to regain 1d8 hit points per level of the spell slot expended.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous choisissez ce cercle au niveau 2, vous obtenez la possibilité d'utiliser Forme sauvage pendant votre tour en tant qu'action bonus, plutôt qu'en tant qu'action.",
              "De plus, lorsque vous êtes transformé par Forme Sauvage, vous pouvez utiliser une action bonus pour dépenser un emplacement de sort afin de récupérer 1d8 points de vie par niveau de l'emplacement de sort dépensé.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.CIRCLE_FORMS,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "The rites of your circle grant you the ability to transform into more dangerous animal forms. Starting at 2nd level, you can use your Wild Shape to transform into a beast with a challenge rating as high as 1. You ignore the Max. CR column of the Beast Shapes table, but must abide by the other limitations there.",
              "Starting at 6th level, you can transform into a beast with a challenge rating as high as your druid level divided by 3, rounded down.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Les rites de votre cercle vous permettent de vous transformer en des formes animales plus dangereuses. À partir du niveau 2, vous pouvez utiliser votre Forme Sauvage pour vous transformer en une bête avec un indice de difficulté allant jusqu'à 1. Vous ignorez la colonne CR max. du tableau des Formes sauvages, mais devez respecter les autres limitations.",
              "À partir du niveau 6, vous pouvez vous transformer en une bête avec un niveau de défi aussi élevé que votre niveau de druide divisé par 3, arrondi à l'inférieur.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.PRIMAL_STRIKE,
      levels: [6],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, your attacks in beast form count as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vos attaques sous forme de bête comptent comme magiques pour surmonter la résistance et l'immunité aux attaques et dégâts non magiques.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ELEMENTAL_WILD_SHAPE,
      levels: [10],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Elemental Wild Shape",
          nameFr: "Forme sauvage élémentaire",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You can expend two uses of Wild Shape at the same time to transform into an air elemental, an earth elemental, a fire elemental, or a water elemental.",
          shortDescriptionFr:
            "Vous pouvez dépenser deux utilisations de Forme sauvage en même temps pour vous transformer en élémentaire d'air, élémentaire de terre, élémentaire de feu ou élémentaire d'eau.",
          isGranted: true,
          sharedResourceId: SharedResourceId.DRUID_WILD_SHAPE,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 10th level, you can expend two uses of Wild Shape at the same time to transform into an air elemental, an earth elemental, a fire elemental, or a water elemental.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 10, vous pouvez dépenser deux utilisations de Forme sauvage en même temps pour vous transformer en élémentaire d'air, élémentaire de terre, élémentaire de feu ou élémentaire d'eau.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.THOUSANS_FORMS,
      levels: [14],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 14th level, you have learned to use magic to alter your physical form in more subtle ways. You can cast the Alter Self spell at will.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 14, vous avez appris à utiliser la magie pour modifier votre apparence physique de manière plus subtile. Vous pouvez lancer le sort Modifier son apparence à volonté.",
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
          "Druids of the Circle of the Moon are fierce guardians of the wilds. Their order gathers under the full moon to share news and trade warnings. They haunt the deepest parts of the wilderness, where they might go for weeks on end before crossing paths with another humanoid creature, let alone another druid.",
          "Changeable as the moon, a druid of this circle might prowl as a great cat one night, soar over the treetops as an eagle the next day, and crash through the undergrowth in bear form to drive off a trespassing monster. The wild is in the druid's blood.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les druides du Cercle de la Lune sont de féroces gardiens des étendues sauvages. Leur ordre se rassemble à la pleine lune pour partager des nouvelles et des avertissements. Ils hantent les profondeurs de la nature, où ils peuvent passer des semaines entières avant de croiser une autre créature humanoïde, et encore moins un autre druide.",
          "Aussi changeant que la lune, un druide de ce cercle peut rôder tel un grand félin une nuit, planer au-dessus des arbres tel un aigle le lendemain, et foncer à travers les sous-bois sous sa forme d'ours pour chasser un monstre intrus. La nature sauvage coule dans les veines du druide.",
        ],
      },
    ],
  },
};
