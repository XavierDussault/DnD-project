import { getSuperiorityDice } from "~dtos/constants/utils/classes-utils";
import { getToolsChoices } from "~dtos/constants/utils/common-choice-utils";
import { ClassName } from "~dtos/enums/class-name";
import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { getManeuversActionGrants, mapManeuver } from "./fighterHelper";

export const BATTLE_MASTER: SubClass = {
  name: SubClassName.BATTLE_MASTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.COMBAT_SUPERIORITY,
      levels: [3],
      actionGrants: getManeuversActionGrants(
        `${ClassName.FIGHTER}.${SubClassFeatureName.COMBAT_SUPERIORITY}`,
      ),
      options: [
        {
          section: "classSelection",
          type: "maneuver",
          isInfinite: false,
          upgrades: { level: 3, times: 3 },
          options: mapManeuver(),
        },
        {
          section: "classSelection",
          type: "maneuver",
          isInfinite: false,
          upgrades: { level: 7, times: 1 },
          options: mapManeuver(),
        },
        {
          section: "classSelection",
          type: "maneuver",
          isInfinite: false,
          upgrades: { level: 10, times: 1 },
          options: mapManeuver(),
        },
        {
          section: "classSelection",
          type: "maneuver",
          isInfinite: false,
          upgrades: { level: 15, times: 1 },
          options: mapManeuver(),
        },
      ],
      uses: {
        amount: getSuperiorityDice,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this archetype at 3rd level, you learn maneuvers that are fueled by special dice called superiority dice.",
              "<strong>Maneuvers.</strong> You learn three maneuvers of your choice. Many maneuvers enhance an attack in some way. You can use only one maneuver per attack. You learn two additional maneuvers of your choice at 7th, 10th, and 15th level. Each time you learn new maneuvers, you can also replace one maneuver you know with a different one.",
              "<strong>Superiority Dice.</strong> You have four superiority dice, which are d8s. A superiority die is expended when you use it. You regain all of your expended superiority dice when you finish a short or long rest. You gain another superiority die at 7th level and one more at 15th level.",
              "<strong>Saving Throws.</strong> Some of your maneuvers require your target to make a saving throw to resist the maneuver's effects. The saving throw DC is calculated as follows:",
              "<strong>Maneuver save DC</strong> = 8 + your proficiency bonus + your Strength or Dexterity modifier (your choice)",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous choisissez cet archétype au niveau 3, vous apprenez des manœuvres alimentées par des dés spéciaux appelés dés de supériorité.",
              "<strong>Manœuvres.</strong> Vous apprenez trois manœuvres de votre choix. Nombre d'entre elles améliorent une attaque d'une manière ou d'une autre. Vous ne pouvez utiliser qu'une seule manœuvre par attaque. Vous apprenez deux manœuvres supplémentaires de votre choix aux niveaux 7, 10 et 15. Chaque fois que vous apprenez une nouvelle manœuvre, vous pouvez également remplacer une manœuvre connue par une autre.",
              "<strong>Dés de supériorité.</strong> Vous disposez de quatre dés de supériorité, des d8. Un dé de supériorité est dépensé lorsque vous l'utilisez. Vous récupérez tous vos dés de supériorité dépensés à la fin d'un court ou long repos. Vous gagnez un autre dé de supériorité au niveau 7, puis un autre au niveau 15.",
              "<strong>Jets de sauvegarde.</strong> Certaines de vos manœuvres nécessitent que votre cible effectue un jet de sauvegarde pour résister à leurs effets. Le DC du jet de sauvegarde est calculé comme suit :",
              "<strong>DC de sauvegarde de manœuvre</strong> = 8 + votre bonus de maîtrise + votre modificateur de Force ou de Dextérité (au choix)",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.STUDENT_OF_WAR,
      levels: [3],
      options: [getToolsChoices("classSelection", 1, [ToolCategory.ARTISAN])],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 3rd level, you gain proficiency with one type of artisan's tools of your choice.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous maîtrisez un type d'outils d'artisan de votre choix.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.KNOW_YOUR_ENEMY,
      levels: [7],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Know Your Enemy",
          nameFr: "Connaître son ennemi",
          actionTime: TimeUnit.SPECIAL,
          isGranted: true,
          shortDescriptionEn:
            "You can spend at least 1 minute observing or interacting with another creature outside combat, you can learn certain information about its capabilities compared to your own. The DM tells you if the creature is your equal, superior, or inferior in regard to two of the following characteristics of your choice: Strength score, Dexterity score, Constitution score, Armor Class, Current hit points, Total class levels, if any, Fighter class levels, if any.",
          shortDescriptionFr:
            "Vous pouvez passer au moins 1 minute à observer ou à interagir avec une autre créature hors combat, vous pouvez en apprendre davantage sur ses capacités par rapport aux vôtres. Le DM vous indique si la créature est égale, supérieure ou inférieure à vous sur deux des caractéristiques suivantes, au choix : Valeur de Force, Valeur de Dextérité, Valeur de Constitution, Classe d'armure, Points de vie actuels, Total des niveaux de classe, si possible, Niveaux de guerrier, si possible.",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 7th level, if you spend at least 1 minute observing or interacting with another creature outside combat, you can learn certain information about its capabilities compared to your own. The DM tells you if the creature is your equal, superior, or inferior in regard to two of the following characteristics of your choice:",
              createUnorderedListDescription([
                "Strength score",
                "Dexterity score",
                "Constitution score",
                "Armor Class",
                "Current hit points",
                "Total class levels, if any",
                "Fighter class levels, if any",
              ]),
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 7, si vous passez au moins 1 minute à observer ou à interagir avec une autre créature hors combat, vous pouvez en apprendre davantage sur ses capacités par rapport aux vôtres. Le DM vous indique si la créature est égale, supérieure ou inférieure à vous sur deux des caractéristiques suivantes, au choix :",
              createUnorderedListDescription([
                "Valeur de Force",
                "Valeur de Dextérité",
                "Valeur de Constitution",
                "Classe d'armure",
                "Points de vie actuels",
                "Total des niveaux de classe, si possible",
                "Niveaux de guerrier, si possible",
              ]),
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.IMPROVED_COMBAT_SUPERIORITY,
      levels: [10, 18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 10th level, your superiority dice turn into d10s. At 18th level, they turn into d12s.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 10, vos dés de supériorité se transforment en d10. Au niveau 18, ils se transforment en d12.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.RELENTLESS,
      levels: [15],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 15th level, when you roll initiative and have no superiority dice remaining, you regain 1 superiority die.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 15, lorsque vous lancez l'initiative et qu'il ne vous reste plus de dés de supériorité, vous récupérez 1 dé de supériorité.",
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
          "Those who emulate the archetypal Battle Master employ martial techniques passed down through generations. To a Battle Master, combat is an academic field, sometimes including subjects beyond battle such as weaponsmithing and calligraphy. Not every fighter absorbs the lessons of history, theory, and artistry that are reflected in the Battle Master archetype, but those who do are well-rounded fighters of great skill and knowledge.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ceux qui imitent l'archétype du Maître de Bataille utilisent des techniques martiales transmises de génération en génération. Pour un Maître de Bataille, le combat est une discipline académique, qui aborde parfois des sujets autres que le combat, comme la fabrication d'armes et la calligraphie. Tous les combattants n'assimilent pas les leçons d'histoire, de théorie et d'art qui se reflètent dans l'archétype du Maître de Bataille, mais ceux qui y parviennent sont des combattants polyvalents, dotés d'une grande habileté et d'un grand savoir.",
        ],
      },
    ],
  },
};
