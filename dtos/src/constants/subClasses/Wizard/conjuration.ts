import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const SCHOOL_OF_CONJURATION: SubClass = {
  name: SubClassName.SCHOOL_OF_CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.CONJURATION_SAVANT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you select this school at 2nd level, the gold and time you must spend to copy a Conjuration spell into your spellbook is halved.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous sélectionnez cette école au niveau 2, l'or et le temps que vous devez dépenser pour copier un sort d'Invocation dans votre grimoire sont réduits de moitié.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MINOR_CONJURATION,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Minor Conjuration",
          nameFr: "Invocation mineure",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to conjure up an inanimate object in your hand or on the ground in an unoccupied space that you can see within 10 feet of you. This object can be no larger than 3 feet on a side and weigh no more than 10 pounds, and its form must be that of a nonmagical object that you have seen. The object is visibly magical, radiating dim light out to 5 feet.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour invoquer un objet inanimé dans votre main ou au sol, dans un espace libre visible à moins de 10 pieds de vous. Cet objet ne doit pas mesurer plus de 90 centimètres de côté et peser plus de 10 livres. Sa forme doit être celle d'un objet non magique que vous avez vu. L'objet est visiblement magique et émet une faible lumière jusqu'à 5 pieds.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level when you select this school, you can use your action to conjure up an inanimate object in your hand or on the ground in an unoccupied space that you can see within 10 feet of you. This object can be no larger than 3 feet on a side and weigh no more than 10 pounds, and its form must be that of a nonmagical object that you have seen. The object is visibly magical, radiating dim light out to 5 feet.",
              "The object disappears after 1 hour, when you use this feature again, or if it takes or deals any damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, lorsque vous sélectionnez cette école, vous pouvez utiliser votre action pour invoquer un objet inanimé dans votre main ou au sol, dans un espace libre visible à moins de 10 pieds de vous. Cet objet ne doit pas mesurer plus de 90 centimètres de côté et peser plus de 10 livres. Sa forme doit être celle d'un objet non magique que vous avez vu. L'objet est visiblement magique et émet une faible lumière jusqu'à 5 pieds.",
              "L'objet disparaît après 1 heure, lorsque vous utilisez à nouveau cette fonctionnalité, ou s'il subit ou inflige des dégâts.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.BENING_TRANSPORTATION,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Benign Transportation",
          nameFr: "Transportation bénigne",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to teleport up to 30 feet to an unoccupied space that you can see. Alternatively, you can choose a space within range that is occupied by a Small or Medium creature. If that creature is willing, you both teleport, swapping places.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour vous téléporter jusqu'à 30 pieds vers un espace libre visible. Vous pouvez également choisir un espace à portée occupé par une créature de petite ou moyenne taille. Si cette créature le souhaite, vous vous téléportez tous les deux, échangeant ainsi vos places.",
          isGranted: true,
          range: 30,
        },
      ],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, you can use your action to teleport up to 30 feet to an unoccupied space that you can see. Alternatively, you can choose a space within range that is occupied by a Small or Medium creature. If that creature is willing, you both teleport, swapping places.",
              "Once you use this feature, you can't use it again until you finish a long rest or you cast a conjuration spell of 1st level or higher.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous pouvez utiliser votre action pour vous téléporter jusqu'à 30 pieds vers un espace libre visible. Vous pouvez également choisir un espace à portée occupé par une créature de petite ou moyenne taille. Si cette créature le souhaite, vous vous téléportez tous les deux, échangeant ainsi vos places.",
              "Une fois que vous avez utilisé cette fonctionnalité, vous ne pouvez plus l'utiliser jusqu'à ce que vous ayez terminé un long repos ou que vous ayez lancé un sort d'Invocation de niveau 1 ou supérieur.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.FOCUSED_CONJURATION,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 10th level, while you are concentrating on a conjuration spell, your concentration can't be broken as a result of taking damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, lorsque vous vous concentrez sur un sort d'Invocation, votre concentration ne peut pas être interrompue par des dégâts subis.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DURABLE_SUMMONS,
      levels: [14],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, any creature that you summon or create with a conjuration spell has 30 temporary hit points.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, toute créature que vous invoquez ou créez avec un sort d'Invocation a 30 points de vie temporaires.",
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
          "As a conjurer, you favor spells that produce objects and creatures out of thin air. You can conjure billowing clouds of killing fog or summon creatures from elsewhere to fight on your behalf. As your mastery grows, you learn spells of transportation and can teleport yourself across vast distances, even to other planes of existence, in an instant.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant qu'invocateur, vous privilégiez les sorts qui créent des objets et des créatures à partir de rien. Vous pouvez invoquer des nuages ​​de brouillard meurtrier ou invoquer des créatures venues d'ailleurs pour combattre à vos côtés. À mesure que votre maîtrise progresse, vous apprenez des sorts de transport et pouvez vous téléporter sur de vastes distances, même vers d'autres plans d'existence, en un instant.",
        ],
      },
    ],
  },
};
