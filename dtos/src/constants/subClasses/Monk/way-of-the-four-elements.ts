import {
  ELEMENT_DISCIPLINES,
  ELEMENTAL_ATTUNEMENT,
} from "~dtos/enums/four-elements-disciplines/four-elements-disciplines";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { ActionGrant } from "~dtos/types/action-grant";
import { SubClass } from "~dtos/types/character-class.type";
import { getActionGrantsForChosenOptions } from "~dtos/utils/commonUtils";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

export const WAY_OF_THE_FOUR_ELEMENTS: SubClass = {
  name: SubClassName.WAY_OF_THE_FOUR_ELEMENTS,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS,
      levels: [3],
      actionGrants: [
        ELEMENTAL_ATTUNEMENT.actionGrants?.[0] as ActionGrant,
        ...getActionGrantsForChosenOptions(
          ELEMENT_DISCIPLINES,
          SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS,
          SharedResourceId.MONK_KI_POINTS,
        ),
      ],
      options: [],
      optionEffects: ELEMENT_DISCIPLINES,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this tradition at 3rd level, you learn magical disciplines that harness the power of the four elements. A discipline requires you to spend ki points each time you use it.",
              "You know the Elemental Attunement discipline and one other elemental discipline of your choice. You learn one additional elemental discipline of your choice at 6th, 11th, and 17th level.",
              "Whenever you learn a new elemental discipline, you can also replace one elemental discipline that you already know with a different discipline.",
              "<strong>Casting Elemental Spells.</strong> Some elemental disciplines allow you to cast spells. See chapter 10 for the general rules of spellcasting. To cast one of these spells, you use its casting time and other rules, but you don't need to provide material components for it.",
              "Once you reach 5th level in this class, you can spend additional ki points to increase the level of an elemental discipline spell that you cast, provided that the spell has an enhanced effect at a higher level, as Burning Hands does. The spell's level increases by 1 for each additional ki point you spend. For example, if you are a 5th-level monk and use Sweeping Cinder Strike to cast Burning Hands, you can spend 3 ki points to cast it as a 2nd-level spell (the discipline's base cost of 2 ki points plus 1).",
              "The maximum number of ki points you can spend to cast a spell in this way (including its base ki point cost and any additional ki points you spend to increase its level) is determined by your monk level, as shown in the Spells and Ki Points table.",
              createDescriptionTable(
                ["Monk Levels", "Maximum Ki Points for a Spell"],
                [
                  ["5th-8th", "3"],
                  ["9th-12th", "4"],
                  ["13th-16th", "5"],
                  ["17th-20th", "6"],
                ],
              ),
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "En choisissant cette tradition au niveau 3, vous apprenez des disciplines magiques qui exploitent le pouvoir des quatre éléments. Chaque discipline nécessite une dépense de points de ki.",
              "Vous maîtrisez la discipline d'Harmonisation élémentaire et une autre discipline élémentaire de votre choix. Vous apprenez une discipline élémentaire supplémentaire de votre choix aux niveaux 6, 11 et 17.",
              "Chaque fois que vous apprenez une nouvelle discipline élémentaire, vous pouvez également remplacer une discipline élémentaire que vous connaissez déjà par une discipline différente.",
              "<strong>Lancer des sorts élémentaires.</strong> Certaines disciplines élémentaires permettent de lancer des sorts. Consultez le chapitre 10 pour les règles générales de lancement de sorts. Pour lancer un de ces sorts, vous utilisez son temps d'incantation et d'autres règles, mais vous n'avez pas besoin de fournir de composants matériels.",
              "Une fois le niveau 5 atteint dans cette classe, vous pouvez dépenser des points de ki supplémentaires pour augmenter le niveau d'un sort de discipline élémentaire que vous lancez, à condition que le sort ait un effet amélioré à un niveau supérieur, comme Mains Brûlantes . Le niveau du sort augmente de 1 pour chaque point de ki supplémentaire dépensé. Par exemple, si vous êtes un moine de niveau 5 et que vous utilisez Frappe de Cendres Balayante pour lancer Mains brûlantes , vous pouvez dépenser 3 points de ki pour le lancer comme un sort de niveau 2 (le coût de base de la discipline est de 2 points de ki plus 1).",
              "Le nombre maximum de points de ki que vous pouvez dépenser pour lancer un sort de cette manière (y compris son coût de base en points de ki et tous les points de ki supplémentaires que vous dépensez pour augmenter son niveau) est déterminé par votre niveau de moine, comme indiqué dans le tableau Sorts et points de ki.",
              createDescriptionTable(
                ["Niveaux de moine", "Points de Ki maximum pour un sort"],
                [
                  ["5-8", "3"],
                  ["9-12", "4"],
                  ["13-16", "5"],
                  ["17-20", "6"],
                ],
              ),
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
          "You follow a monastic tradition that teaches you to harness the elements. When you focus your ki, you can align yourself with the forces of creation and bend the four elements to your will, using them as an extension of your body. Some members of this tradition dedicate themselves to a single element, but others weave the elements together.",
          "Many monks of this tradition tattoo their bodies with representations of their ki powers, commonly imagined as coiling dragons, but also as phoenixes, fish, plants, mountains, and cresting waves.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous suivez une tradition monastique qui vous apprend à maîtriser les éléments. En concentrant votre ki, vous pouvez vous aligner sur les forces de la création et plier les quatre éléments à votre volonté, les utilisant comme une extension de votre corps. Certains membres de cette tradition se consacrent à un seul élément, tandis que d'autres les tissent ensemble.",
          "De nombreux moines de cette tradition tatouent leur corps avec des représentations de leurs pouvoirs ki, généralement imaginés comme des dragons enroulés, mais aussi comme des phénix, des poissons, des plantes, des montagnes et des vagues déferlantes.",
        ],
      },
    ],
  },
};
