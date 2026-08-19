import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";

export const SCHOOL_OF_TRANSMUTATION: SubClass = {
  name: SubClassName.SCHOOL_OF_TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.TRANSMUTATION_SAVANT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you select this school at 2nd level, the gold and time you must spend to copy a Transmutation spell into your spellbook is halved.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous sélectionnez cette école au niveau 2, l'or et le temps que vous devez dépenser pour copier un sort de Transmutation dans votre grimoire sont réduits de moitié.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MINOR_ALCHEMY,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Minor Alchemy",
          nameFr: "Alchimie mineure",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "Starting at 2nd level when you select this school, you can temporarily alter the physical properties of one nonmagical object, changing it from one substance into another. You perform a special alchemical procedure on one object composed entirely of wood, stone (but not a gemstone), iron, copper, or silver, transforming it into a different one of those materials. For each 10 minutes you spend performing the procedure, you can transform up to 1 cubic foot of material. After 1 hour, or until you lose your concentration (as if you were concentrating on a spell), the material reverts to its original substance.",
          shortDescriptionFr:
            "À partir du niveau 2, lorsque vous sélectionnez cette école, vous pouvez modifier temporairement les propriétés physiques d'un objet non magique, le transformant d'une substance en une autre. Vous effectuez une procédure alchimique spéciale sur un objet entièrement composé de bois, de pierre (mais pas de gemme), de fer, de cuivre ou d'argent, le transformant en un autre de ces matériaux. Toutes les 10 minutes passées à effectuer cette procédure, vous pouvez transformer jusqu'à 1 pied cube de matériau. Au bout d'une heure, ou jusqu'à ce que vous perdiez votre concentration (comme si vous vous concentriez sur un sort), le matériau retrouve sa substance d'origine.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level when you select this school, you can temporarily alter the physical properties of one nonmagical object, changing it from one substance into another. You perform a special alchemical procedure on one object composed entirely of wood, stone (but not a gemstone), iron, copper, or silver, transforming it into a different one of those materials. For each 10 minutes you spend performing the procedure, you can transform up to 1 cubic foot of material. After 1 hour, or until you lose your concentration (as if you were concentrating on a spell), the material reverts to its original substance.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, lorsque vous sélectionnez cette école, vous pouvez modifier temporairement les propriétés physiques d'un objet non magique, le transformant d'une substance en une autre. Vous effectuez une procédure alchimique spéciale sur un objet entièrement composé de bois, de pierre (mais pas de gemme), de fer, de cuivre ou d'argent, le transformant en un autre de ces matériaux. Toutes les 10 minutes passées à effectuer cette procédure, vous pouvez transformer jusqu'à 1 pied cube de matériau. Au bout d'une heure, ou jusqu'à ce que vous perdiez votre concentration (comme si vous vous concentriez sur un sort), le matériau retrouve sa substance d'origine.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.TRANSMUTERS_STONE,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Transmuter's Stone",
          nameFr: "Pierre du transmuteur",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "Starting at 6th level, you can spend 8 hours creating a transmuter's stone that stores transmutation magic. You can benefit from the stone yourself or give it to another creature. A creature gains a benefit of your choice as long as the stone is in the creature's possession. When you create the stone, choose the benefit from the following options: Darkvision out to a range of 60 feet; An increase to speed of 10 feet while the creature is unencumbered; Proficiency in Constitution saving throws; Resistance to acid, cold, fire, lightning, or thunder damage (your choice whenever you choose this benefit). Each time you cast a transmutation spell of 1st level or higher, you can change the effect of your stone if the stone is on your person. If you create a new transmuter's stone, the previous one ceases to function.",
          shortDescriptionFr:
            "À partir du niveau 6, vous pouvez consacrer 8 heures à la création d'une pierre de transmutation qui emmagasine la magie de transmutation. Vous pouvez en bénéficier vous-même ou la donner à une autre créature. Une créature bénéficie d'un avantage de votre choix tant qu'elle possède la pierre. Lors de la création de la pierre, choisissez l'avantage parmi les options suivantes : Vision dans le noir jusqu'à une portée de 60 pieds ; Une augmentation de la vitesse de 10 pieds lorsque la créature n'est pas encombrée ; Maîtrise des jets de sauvegarde de Constitution ; Résistance aux dégâts causés par l'acide, le froid, le feu, la foudre ou le tonnerre (votre choix lorsque vous choisissez cet avantage). Chaque fois que vous lancez un sort de transmutation de niveau 1 ou supérieur, vous pouvez modifier l'effet de votre pierre si la pierre est sur votre personne. Si vous créez une nouvelle pierre de transmutation, la précédente cesse de fonctionner.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, you can spend 8 hours creating a transmuter's stone that stores transmutation magic. You can benefit from the stone yourself or give it to another creature. A creature gains a benefit of your choice as long as the stone is in the creature's possession. When you create the stone, choose the benefit from the following options:",
              createUnorderedListDescription([
                "Darkvision out to a range of 60 feet",
                "An increase to speed of 10 feet while the creature is unencumbered",
                "Proficiency in Constitution saving throws",
                "Resistance to acid, cold, fire, lightning, or thunder damage (your choice whenever you choose this benefit)",
              ]),
              "Each time you cast a transmutation spell of 1st level or higher, you can change the effect of your stone if the stone is on your person.",
              "If you create a new transmuter's stone, the previous one ceases to function.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous pouvez consacrer 8 heures à la création d'une pierre de transmutation qui emmagasine la magie de transmutation. Vous pouvez en bénéficier vous-même ou la donner à une autre créature. Une créature bénéficie d'un avantage de votre choix tant qu'elle possède la pierre. Lors de la création de la pierre, choisissez l'avantage parmi les options suivantes :",
              createUnorderedListDescription([
                "Vision dans le noir jusqu'à une portée de 60 pieds",
                "Une augmentation de la vitesse de 10 pieds lorsque la créature n'est pas encombrée",
                "Maîtrise des jets de sauvegarde de Constitution",
                "Résistance aux dégâts causés par l'acide, le froid, le feu, la foudre ou le tonnerre (votre choix lorsque vous choisissez cet avantage)",
              ]),
              "Chaque fois que vous lancez un sort de transmutation de niveau 1 ou supérieur, vous pouvez modifier l'effet de votre pierre si la pierre est sur votre personne.",
              "Si vous créez une nouvelle pierre de transmutation, la précédente cesse de fonctionner.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SHAPECHANGER,
      levels: [10],
      uses: {
        amount: 1,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 10th level, you add the Polymorph spell to your spellbook, if it is not there already. You can cast Polymorph without expending a spell slot. When you do so, you can target only yourself and transform into a beast whose challenge rating is 1 or lower.",
              "Once you cast Polymorph in this way, you can't do so again until you finish a short or long rest, though you can still cast it normally using an available spell slot.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 10, vous ajoutez le sort Polymorphe à votre grimoire, s'il n'y est pas déjà. Vous pouvez lancer Polymorphe sans dépenser d'emplacement de sort. Ce faisant, vous ne pouvez cibler que vous-même et vous transformer en une bête dont le niveau de difficulté est de 1 ou moins.",
              "Une fois que vous avez lancé Polymorphe de cette manière, vous ne pouvez plus le faire avant d'avoir terminé un court ou long repos, bien que vous puissiez toujours le lancer normalement en utilisant un emplacement de sort disponible.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MASTER_TRANSMUTER,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Master Transmuter",
          nameFr: "Maître transmutateur",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "Starting at 14th level, you can use your action to consume the reserve of transmutation magic stored within your transmuter's stone in a single burst. Your transmuter's stone is destroyed and can't be remade until you finish a long rest.",
          shortDescriptionFr:
            "À partir du niveau 14, vous pouvez utiliser votre action pour consommer d'un seul coup la réserve de magie de transmutation contenue dans votre pierre de transmutation. Votre pierre de transmutation est détruite et ne peut être reconstituée qu'après un long repos.",
          isGranted: true,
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
              "Starting at 14th level, you can use your action to consume the reserve of transmutation magic stored within your transmuter's stone in a single burst. When you do so, choose one of the following effects. Your transmuter's stone is destroyed and can't be remade until you finish a long rest.",
              "<strong>Major Transformation.</strong> You can transmute one nonmagical object – no larger than a 5-foot cube – into another nonmagical object of similar size and mass and of equal or lesser value. You must spend 10 minutes handling the object to transform it.",
              "<strong>Panacea.</strong> You remove all curses, diseases, and poisons affecting a creature that you touch with the transmuter's stone. The creature also regains all its hit points.",
              "<strong>Restore Life.</strong> You cast the Raise Dead spell on a creature you touch with the transmuter's stone, without expending a spell slot or needing to have the spell in your spellbook.",
              "<strong>Restore Youth.</strong> You touch the transmuter's stone to a willing creature, and that creature's apparent age is reduced by 3d10 years, to a minimum of 13 years. This effect doesn't extend the creature's lifespan.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, vous pouvez utiliser votre action pour consommer d'un seul coup la réserve de magie de transmutation contenue dans votre pierre de transmutation. Ce faisant, choisissez l'un des effets suivants : votre pierre de transmutation est détruite et ne peut être reconstituée qu'après un long repos.",
              "<strong>Transformation majeure.</strong> Vous pouvez transmuter un objet non magique – pas plus grand qu'un cube de 1,50 m – en un autre objet non magique de taille et de masse similaires, et de valeur égale ou inférieure. Vous devez passer 10 minutes à manipuler l'objet pour le transformer.",
              "<strong>Panacée.</strong> Vous supprimez toutes les malédictions, maladies et poisons affectant une créature que vous touchez avec la pierre du transmutateur. La créature récupère également tous ses points de vie.",
              "<strong>Restaurer la vie.</strong> Vous lancez le sort Relever les morts sur une créature que vous touchez avec la pierre du transmutateur, sans dépenser d'emplacement de sort ni avoir besoin d'avoir le sort dans votre grimoire.",
              "<strong>Restaurer la jeunesse.</strong> Si vous touchez une créature consentante avec la pierre du transmutateur, son âge apparent est réduit de 3d10 ans, jusqu'à un minimum de 13 ans. Cet effet ne prolonge pas la durée de vie de la créature.",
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
          "You are a student of spells that modify energy and matter. To you, the world is not a fixed thing, but eminently mutable, and you delight in being an agent of change. You wield the raw stuff of creation and learn to alter both physical forms and mental qualities. Your magic gives you the tools to become a smith on reality's forge.",
          "Some transmuters are tinkerers and pranksters, turning people into toads and transforming copper into silver for fun and occasional profit. Others pursue their magical studies with deadly seriousness, seeking the power of the gods to make and destroy worlds.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous étudiez les sorts qui modifient l'énergie et la matière. Pour vous, le monde n'est pas figé, mais éminemment changeant, et vous vous délectez d'être un acteur du changement. Vous maniez la matière première de la création et apprenez à modifier les formes physiques et les qualités mentales. Votre magie vous donne les outils pour devenir un forgeron dans la forge de la réalité.",
          "Certains transmutateurs sont des bricoleurs et des farceurs, transformant les gens en crapauds et le cuivre en argent pour le plaisir et un profit occasionnel. D'autres poursuivent leurs études magiques avec un sérieux mortel, en quête du pouvoir des dieux pour créer et détruire des mondes.",
        ],
      },
    ],
  },
};
