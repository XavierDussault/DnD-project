import { SUBCLASSCASTER_SPELL_SLOTS } from "~dtos/constants/classes/spellSlots";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";

export const ARCANE_TRICKSTER: SubClass = {
  name: SubClassName.ARCANE_TRICKSTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellCastingClass: ClassName.WIZARD,
  spellCastingAbility: Ability.INTELLIGENCE,
  spellsUpgrades: [
    { action: "learn", level: 3, spells: [SpellName.MAGE_HAND] },
  ],
  table: {
    columns: [
      {
        key: "cantrips",
        title: {
          fr: "Tours de magie",
          en: "Cantrips Known",
        },
        values: [3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
      },
      {
        key: "spells",
        title: {
          fr: "Sorts connus",
          en: "Spells Known",
        },
        values: [3, 4, 4, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 11, 11, 12, 13],
      },
    ],
    spellsSlotsColumns: SUBCLASSCASTER_SPELL_SLOTS,
  },
  features: [
    {
      name: ClassFeatureName.SPELLCASTING,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you reach 3rd level, you augment your martial prowess with the ability to cast spells.",
            ],
          },
          {
            title: "Cantrips",
            content: [
              "You learn three cantrips: Mage Hand and two other cantrips of your choice from the wizard spell list. You learn another wizard cantrip of your choice at 10th level.",
            ],
          },
          {
            title: "Spell Slots",
            content: [
              "The Arcane Trickster Spellcasting table shows how many spell slots you have to cast your wizard spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell's level or higher. You regain all expended spell slots when you finish a long rest.",
              "For example, if you know the 1st-level spell Charm Person and have a 1st-level and a 2nd-level spell slot available, you can cast Charm Person using either slot.",
            ],
          },
          {
            title: "Spells Known of 1st Level and Higher",
            content: [
              "You know three 1st-level wizard spells of your choice, two of which you must choose from the enchantment and illusion spells on the wizard spell list.",
              "The Spells Known column of the Arcane Trickster Spellcasting table shows when you learn more wizard spells of 1st level or higher. Each of these spells must be an enchantment or illusion spell of your choice, and must be of a level for which you have spell slots. For instance, when you reach 7th level in this class, you can learn one new spell of 1st or 2nd level.",
              "The spells you learn at 8th, 14th, and 20th level can come from any school of magic.",
              "Whenever you gain a level in this class, you can replace one of the wizard spells you know with another spell of your choice from the wizard spell list. The new spell must be of a level for which you have spell slots, and it must be an enchantment or illusion spell, unless you're replacing the spell you gained at 3rd, 8th, 14th, or 20th level from any school of magic.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "Intelligence is your spellcasting ability for your wizard spells, since you learn your spells through dedicated study and memorization. You use your Intelligence whenever a spell refers to your spellcasting ability. In addition, you use your Intelligence modifier when setting the saving throw DC for a wizard spell you cast and when making an attack roll with one.",
              "<strong>Spell save DC</strong> = 8 + your proficiency bonus + your Intelligence modifier",
              "<strong>Spell attack modifier</strong> = your proficiency bonus + your Intelligence modifier",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous atteignez le niveau 3, vous augmentez vos prouesses martiales avec la capacité de lancer des sorts.",
            ],
          },
          {
            title: "Tours de magie",
            content: [
              "Vous apprenez trois tours de magie : Main de Mage et deux autres de votre choix parmi la liste de sorts de magicien . Vous apprenez un autre tour de magie de magicien de votre choix au niveau 10.",
            ],
          },
          {
            title: "Emplacements de sorts",
            content: [
              "Le tableau de lancement de sorts de l'Arnaqueur arcanique indique le nombre d'emplacements de sorts dont vous disposez pour lancer vos sorts de magicien de niveau 1 et supérieur. Pour lancer un de ces sorts, vous devez dépenser un emplacement de son niveau ou supérieur. Vous récupérez tous les emplacements de sorts dépensés à la fin d'un long repos.",
              "Par exemple, si vous connaissez le sort de niveau 1 Charme-personne et que vous avez un emplacement de sort de niveau 1 et un emplacement de sort de niveau 2 disponibles, vous pouvez lancer Charme-personne en utilisant l'un ou l'autre emplacement.",
            ],
          },
          {
            title: "Sorts connus de niveau 1 ou plus",
            content: [
              "Vous connaissez trois sorts de magicien de niveau 1 de votre choix, dont deux que vous devez choisir parmi les sorts d'enchantement et d'illusion de la liste des sorts de magicien.",
              "La colonne Sorts connus du tableau de lancement de sorts de l'Arnaqueur arcanique indique quand vous apprenez davantage de sorts de magicien de niveau 1 ou supérieur. Chacun de ces sorts doit être un enchantement ou une illusion de votre choix, et doit être d'un niveau pour lequel vous disposez d'emplacements de sort. Par exemple, lorsque vous atteignez le niveau 7 dans cette classe, vous pouvez apprendre un nouveau sort de niveau 1 ou 2.",
              "Les sorts que vous apprenez aux niveaux 8, 14 et 20 peuvent provenir de n'importe quelle école de magie.",
              "À chaque fois que vous gagnez un niveau dans cette classe, vous pouvez remplacer un sort de magicien que vous connaissez par un autre de votre choix, issu de la liste des sorts de magicien. Le nouveau sort doit être d'un niveau pour lequel vous disposez d'emplacements de sorts, et il doit s'agir d'un sort d'enchantement ou d'illusion, sauf si vous remplacez un sort acquis aux niveaux 3, 8, 14 ou 20, quelle que soit l'école de magie.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "L'Intelligence est votre capacité d'incantation pour vos sorts de magicien, car vous les apprenez par l'étude et la mémorisation. Vous utilisez votre Intelligence chaque fois qu'un sort fait référence à votre capacité d'incantation. De plus, vous utilisez votre modificateur d'Intelligence pour définir le DC du jet de sauvegarde d'un sort de magicien que vous lancez et pour effectuer un jet d'attaque avec un sort.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur d'Intelligence",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur d'Intelligence",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MAGE_HAND_LEGERDEMAIN,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 3rd level, when you cast Mage Hand, you can make the spectral hand invisible, and you can perform the following additional tasks with it:",
              createUnorderedListDescription([
                "You can stow one object the hand is holding in a container worn or carried by another creature.",
                "You can retrieve an object in a container worn or carried by another creature.",
                "You can use thieves' tools to pick locks and disarm traps at range.",
              ]),
              "You can perform one of these tasks without being noticed by a creature if you succeed on a Dexterity (Sleight of Hand) check contested by the creature's Wisdom (Perception) check.",
              "In addition, you can use the bonus action granted by your Cunning Action to control the hand.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 3, lorsque vous lancez Main de Mage , vous pouvez rendre la main spectrale invisible et effectuer les tâches supplémentaires suivantes avec elle :",
              createUnorderedListDescription([
                "Vous pouvez ranger un objet que la main tient dans un récipient porté ou transporté par une autre créature.",
                "Vous pouvez récupérer un objet dans un conteneur porté ou transporté par une autre créature.",
                "Vous pouvez utiliser les outils des voleurs pour crocheter les serrures et désamorcer les pièges à distance",
              ]),
              "Vous pouvez effectuer l'une de ces tâches sans être remarqué par une créature si vous réussissez un test de Dextérité (Escamotage) contesté par le test de Sagesse (Perception) de la créature.",
              "De plus, vous pouvez utiliser l'action bonus accordée par votre action de Ruse pour contrôler la main.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MAGICAL_AMBUSH,
      levels: [9],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 9th level, if you are hidden from a creature when you cast a spell on it, the creature has disadvantage on any saving throw it makes against the spell this turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 9, si vous êtes caché d'une créature lorsque vous lancez un sort sur elle, la créature a un désavantage sur tout jet de sauvegarde qu'elle effectue contre le sort ce tour-ci.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.VERSATILE_TRICKSTER,
      actionGrants: [
        {
          kind: "action",
          nameEn: "Versatile Trickster",
          nameFr: "Arnaqueur polyvalent",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You gain the ability to distract targets with your Mage Hand. As a bonus action on your turn, you can designate a creature within 5 feet of the spectral hand created by the spell. Doing so gives you advantage on attack rolls against that creature until the end of the turn.",
          shortDescriptionFr:
            "Vous obtenez la capacité de distraire vos cibles avec votre Main de Mage . Comme action bonus à votre tour, vous pouvez désigner une créature à 5 pieds ou moins de la main spectrale créée par le sort. Cela vous confère un avantage sur vos jets d'attaque contre cette créature jusqu'à la fin du tour.",
          isGranted: true,
        },
      ],
      levels: [13],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 13th level, you gain the ability to distract targets with your Mage Hand. As a bonus action on your turn, you can designate a creature within 5 feet of the spectral hand created by the spell. Doing so gives you advantage on attack rolls against that creature until the end of the turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 13, vous obtenez la capacité de distraire vos cibles avec votre Main de Mage . Comme action bonus à votre tour, vous pouvez désigner une créature à 5 pieds ou moins de la main spectrale créée par le sort. Cela vous confère un avantage sur vos jets d'attaque contre cette créature jusqu'à la fin du tour.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SPELL_THIEF,
      levels: [17],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Spell Thief",
          nameFr: "Voleur de sorts",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "You gain the ability to magically steal the knowledge of how to cast a spell from another spellcaster. Immediately after a creature casts a spell that targets you or includes you in its area of effect, you can use your reaction to force the creature to make a saving throw with its spellcasting ability modifier. The DC equals your spell save DC. On a failed save, you negate the spell's effect against you, and you steal the knowledge of the spell if it is at least 1st level and of a level you can cast (it doesn't need to be a wizard spell). For the next 8 hours, you know the spell and can cast it using your spell slots. The creature can't cast that spell until the 8 hours have passed.",
          shortDescriptionFr:
            "Vous obtenez la capacité de voler par magie les connaissances nécessaires pour lancer un sort à un autre lanceur de sorts. Immédiatement après qu'une créature lance un sort qui vous cible ou vous inclut dans sa zone d'effet, vous pouvez utiliser votre réaction pour la forcer à effectuer un jet de sauvegarde avec son modificateur de caractéristique de lancement de sorts. Le DC est égal à votre DC de sauvegarde de sort. En cas d'échec, vous annulez l'effet du sort contre vous et vous volez la connaissance du sort s'il est au moins de niveau 1 et d'un niveau que vous pouvez lancer (il n'est pas nécessaire que ce soit un sort de magicien). Pendant les 8 heures qui suivent, vous connaissez le sort et pouvez le lancer en utilisant vos emplacements de sorts. La créature ne peut pas lancer ce sort avant la fin de ces 8 heures.",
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
              "At 17th level, you gain the ability to magically steal the knowledge of how to cast a spell from another spellcaster.",
              "Immediately after a creature casts a spell that targets you or includes you in its area of effect, you can use your reaction to force the creature to make a saving throw with its spellcasting ability modifier. The DC equals your spell save DC. On a failed save, you negate the spell's effect against you, and you steal the knowledge of the spell if it is at least 1st level and of a level you can cast (it doesn't need to be a wizard spell). For the next 8 hours, you know the spell and can cast it using your spell slots. The creature can't cast that spell until the 8 hours have passed.",
              "Once you use this feature, you can't use it again until you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, vous obtenez la capacité de voler par magie les connaissances nécessaires pour lancer un sort à un autre lanceur de sorts.",
              "Immédiatement après qu'une créature lance un sort qui vous cible ou vous inclut dans sa zone d'effet, vous pouvez utiliser votre réaction pour la forcer à effectuer un jet de sauvegarde avec son modificateur de caractéristique de lancement de sorts. Le DC est égal à votre DC de sauvegarde de sort. En cas d'échec, vous annulez l'effet du sort contre vous et vous volez la connaissance du sort s'il est au moins de niveau 1 et d'un niveau que vous pouvez lancer (il n'est pas nécessaire que ce soit un sort de magicien). Pendant les 8 heures qui suivent, vous connaissez le sort et pouvez le lancer en utilisant vos emplacements de sorts. La créature ne peut pas lancer ce sort avant la fin de ces 8 heures.",
              "Une fois que vous avez utilisé cette fonctionnalité, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un long repos.",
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
          "Some rogues enhance their fine-honed skills of stealth and agility with magic, learning tricks of enchantment and illusion. These rogues include pickpockets and burglars, but also pranksters, mischief-makers, and a significant number of adventurers.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Certains voleurs perfectionnent leurs habiletés de furtivité et d'agilité grâce à la magie, apprenant des tours d'enchantement et d'illusion. Parmi ces voleurs, on trouve des pickpockets et des cambrioleurs, mais aussi des farceurs, des fauteurs de troubles et un nombre important d'aventuriers.",
        ],
      },
    ],
  },
};
