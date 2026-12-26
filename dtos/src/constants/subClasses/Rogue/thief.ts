import { SkillName } from "~dtos/enums/skill-name";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const THIEF: SubClass = {
  name: SubClassName.THIEF,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.FAST_HANDS,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Fast Hands",
          nameFr: "Mains rapides",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You can use the bonus action granted by your Cunning Action to make a Dexterity (Sleight of Hand) check, use your thieves' tools to disarm a trap or open a lock, or take the Use an Object action.",
          shortDescriptionFr:
            "Vous pouvez utiliser l'action bonus accordée par votre action de Ruse pour effectuer un test de Dextérité (Escamotage), utiliser vos outils de voleur pour désamorcer un piège ou ouvrir une serrure, ou effectuer l'action Utiliser un objet.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 3rd level, you can use the bonus action granted by your Cunning Action to make a Dexterity (Sleight of Hand) check, use your thieves' tools to disarm a trap or open a lock, or take the Use an Object action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 3, vous pouvez utiliser l'action bonus accordée par votre action de Ruse pour effectuer un test de Dextérité (Escamotage), utiliser vos outils de voleur pour désamorcer un piège ou ouvrir une serrure, ou effectuer l'action Utiliser un objet.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SECOND_STORY_WORK,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this archetype at 3rd level, you gain the ability to climb faster than normal; climbing no longer costs you extra movement.",
              "In addition, when you make a running jump, the distance you cover increases by a number of feet equal to your Dexterity modifier.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous choisissez cet archétype au niveau 3, vous obtenez la capacité de grimper plus vite que la normale ; grimper ne vous coûte plus de mouvement supplémentaire.",
              "De plus, lorsque vous effectuez un saut en courant, la distance que vous parcourez augmente d'un nombre de pieds égal à votre modificateur de Dextérité.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SUPREME_SNEAK,
      levels: [9],
      skillAdvantage: [
        {
          name: SkillName.STEALTH,
          en: "if you move no more than half your speed on the same turn",
          fr: "si vous ne vous déplacez pas de plus de la moitié de votre vitesse au cours du même tour",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 9th level, you have advantage on a Dexterity (Stealth) check if you move no more than half your speed on the same turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 9, vous avez l'avantage sur un test de Dextérité (Discrétion) si vous ne vous déplacez pas de plus de la moitié de votre vitesse au cours du même tour.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.USE_MAGIC_DEVICE,
      levels: [13],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 13th level, you have learned enough about the workings of magic that you can improvise the use of items even when they are not intended for you. You ignore all class, race, and level requirements on the use of magic items.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 13, vous maîtrisez suffisamment le fonctionnement de la magie pour improviser l'utilisation d'objets, même s'ils ne vous sont pas destinés. Vous ignorez toutes les conditions de classe, de race et de niveau relatives à l'utilisation des objets magiques.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.THIEVES_REFLEXES,
      levels: [17],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you reach 17th level, you have become adept at laying ambushes and quickly escaping danger. You can take two turns during the first round of any combat. You take your first turn at your normal initiative and your second turn at your initiative minus 10. You can't use this feature when you are surprised.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, vous êtes devenu expert en embuscades et en fuite rapide. Vous pouvez jouer deux tours lors du premier round de chaque combat. Le premier tour se déroule à votre initiative normale et le second à votre initiative moins 10. Vous ne pouvez pas utiliser cette capacité en cas de surprise.",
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
          "You hone your skills in the larcenous arts. Burglars, bandits, cutpurses, and other criminals typically follow this archetype, but so do rogues who prefer to think of themselves as professional treasure seekers, explorers, delvers, and investigators. In addition to improving your agility and stealth, you learn skills useful for delving into ancient ruins, reading unfamiliar languages, and using magic items you normally couldn't employ.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous perfectionnez vos habiletés dans l'art du vol. Les cambrioleurs, bandits, voleurs à la tire et autres criminels suivent généralement cet archétype, tout comme les roublards qui préfèrent se considérer comme des chercheurs de trésors, des explorateurs, des fouilleurs et des enquêteurs professionnels. En plus d'améliorer votre agilité et votre furtivité, vous acquérez des habiletés utiles pour fouiller des ruines antiques, lire des langues inconnues et utiliser des objets magiques habituellement inaccessibles.",
        ],
      },
    ],
  },
};
