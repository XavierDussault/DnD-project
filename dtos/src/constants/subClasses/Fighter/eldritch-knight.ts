import { SUBCLASSCASTER_SPELL_SLOTS } from "~dtos/constants/classes/spellSlots";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const ELDRITCH_KNIGHT: SubClass = {
  name: SubClassName.ELDRITCH_KNIGHT,
  source: Source.PLAYER_HANDBOOK,
  spellCastingClass: ClassName.WIZARD,
  spellCastingAbility: Ability.INTELLIGENCE,
  edition: 2014,
  table: {
    columns: [
      {
        key: "cantrips",
        title: {
          fr: "Tours de magie",
          en: "Cantrips Known",
        },
        values: [2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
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
              "You learn two cantrips of your choice from the wizard spell list. You learn an additional wizard cantrip of your choice at 10th level.",
            ],
          },
          {
            title: "Spell Slots",
            content: [
              "The Eldritch Knight Spellcasting table shows how many spell slots you have to cast your wizard spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell's level or higher. You regain all expended spell slots when you finish a long rest.",
              "For example, if you know the 1st-level spell Shield and have a 1st-level and a 2nd-level spell slot available, you can cast Shield using either slot.",
            ],
          },
          {
            title: "Spells Known of 1st Level and Higher",
            content: [
              "You know three 1st-level wizard spells of your choice, two of which you must choose from the abjuration and evocation spells on the wizard spell list.",
              "The Spells Known column of the Eldritch Knight Spellcasting table shows when you learn more wizard spells of 1st level or higher. Each of these spells must be an abjuration or evocation spell of your choice, and must be of a level for which you have spell slots. For instance, when you reach 7th level in this class, you can learn one new spell of 1st or 2nd level.",
              "The spells you learn at 8th, 14th, and 20th level can come from any school of magic.",
              "Whenever you gain a level in this class, you can replace one of the wizard spells you know with another spell of your choice from the wizard spell list. The new spell must be of a level for which you have spell slots, and it must be an abjuration or evocation spell, unless you're replacing the spell you gained at 3rd, 8th, 14th, or 20th level from any school of magic.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "Intelligence is your spellcasting ability for your wizard spells, since you learn your spells through study and memorization. You use your Intelligence whenever a spell refers to your spellcasting ability. In addition, you use your Intelligence modifier when setting the saving throw DC for a wizard spell you cast and when making an attack roll with one.",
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
              "Vous apprenez deux tours de magie de votre choix parmi la liste de sorts de magicien . Vous apprenez un tour de magie supplémentaire de votre choix au niveau 10.",
            ],
          },
          {
            title: "Emplacements de sorts",
            content: [
              "Le tableau de lancement de sorts du Chevalier occulte indique le nombre d'emplacements de sorts dont vous disposez pour lancer vos sorts de magicien de niveau 1 et supérieur. Pour lancer un de ces sorts, vous devez dépenser un emplacement de son niveau ou supérieur. Vous récupérez tous les emplacements de sorts dépensés à la fin d'un long repos.",
              "Par exemple, si vous connaissez le sort Bouclier de niveau 1 et que vous disposez d'un emplacement de sort de niveau 1 et d'un emplacement de sort de niveau 2 disponibles, vous pouvez lancer Bouclier en utilisant l'un ou l'autre emplacement.",
            ],
          },
          {
            title: "Sorts connus de niveau 1 ou plus",
            content: [
              "Vous connaissez trois sorts de magicien de niveau 1 de votre choix, dont deux que vous devez choisir parmi les sorts d'abjuration et d'évocation de la liste des sorts de magicien.",
              "La colonne Sorts connus du tableau de lancement de sorts du Chevalier Eldritch indique quand vous apprenez des sorts de magicien de niveau 1 ou supérieur. Chacun de ces sorts doit être un sort d'abjuration ou d'évocation de votre choix, et doit être d'un niveau pour lequel vous disposez d'emplacements de sort. Par exemple, lorsque vous atteignez le niveau 7 dans cette classe, vous pouvez apprendre un nouveau sort de niveau 1 ou 2.",
              "Les sorts que vous apprenez aux niveaux 8, 14 et 20 peuvent provenir de n'importe quelle école de magie.",
              "À chaque fois que vous gagnez un niveau dans cette classe, vous pouvez remplacer un sort de magicien que vous connaissez par un autre de votre choix, issu de la liste des sorts de magicien. Le nouveau sort doit être d'un niveau pour lequel vous disposez d'emplacements de sorts, et il doit s'agir d'un sort d'abjuration ou d'évocation, sauf si vous remplacez un sort acquis aux niveaux 3, 8, 14 ou 20, quelle que soit l'école de magie.",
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
      name: SubClassFeatureName.WEAPON_BOND,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Create Weapon Bond",
          nameFr: "Créer un lien d'arme",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You can perform a ritual to create a magical bond between yourself and one weapon.",
          shortDescriptionFr:
            "Vous pouvez effectuer un rituel pour créer un lien magique entre vous et une arme.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 3rd level, you learn a ritual that creates a magical bond between yourself and one weapon. You perform the ritual over the course of 1 hour, which can be done during a short rest. The weapon must be within your reach throughout the ritual, at the conclusion of which you touch the weapon and forge the bond.",
              "Once you have bonded a weapon to yourself, you can't be disarmed of that weapon unless you are incapacitated. If it is on the same plane of existence, you can summon that weapon as a bonus action on your turn, causing it to teleport instantly to your hand.",
              "You can have up to two bonded weapons, but can summon only one at a time with your bonus action. If you attempt to bond with a third weapon, you must break the bond with one of the other two.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous apprenez un rituel qui crée un lien magique entre vous et une arme. Ce rituel dure une heure, que vous pouvez effectuer pendant un court repos. L'arme doit être à votre portée pendant toute la durée du rituel. À la fin du rituel, vous la touchez et forgez le lien.",
              "Une fois que vous avez lié une arme à vous-même, vous ne pouvez plus vous en séparer, sauf si vous êtes neutralisé. Si elle se trouve sur le même plan d'existence, vous pouvez l'invoquer comme action bonus à votre tour, la téléportant instantanément dans votre main.",
              "Vous pouvez avoir jusqu'à deux armes liées, mais vous ne pouvez en invoquer qu'une seule à la fois avec votre action bonus. Si vous tentez de vous lier à une troisième arme, vous devez rompre le lien avec l'une des deux autres.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.WAR_MAGIC,
      levels: [7],
      actionGrants: [
        {
          kind: "action",
          nameEn: "War Magic",
          nameFr: "Magie de guerre",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "When you use your action to cast a cantrip, you can make one weapon attack as a bonus action.",
          shortDescriptionFr:
            "Lorsque vous utilisez votre action pour lancer un tour de magie, vous pouvez effectuer une attaque d'arme comme action bonus.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 7th level, when you use your action to cast a cantrip, you can make one weapon attack as a bonus action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 7, lorsque vous utilisez votre action pour lancer un tour de magie, vous pouvez effectuer une attaque d'arme comme action bonus.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ELDRITCH_STRIKE,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 10th level, you learn how to make your weapon strikes undercut a creature's resistance to your spells. When you hit a creature with a weapon attack, that creature has disadvantage on the next saving throw it makes against a spell you cast before the end of your next turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 10, vous apprenez à utiliser vos attaques d'armes pour réduire la résistance d'une créature à vos sorts. Lorsque vous touchez une créature avec une attaque d'arme, celle-ci subit un désavantage à son prochain jet de sauvegarde contre un sort lancé avant la fin de votre prochain tour.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ARCANE_CHARGE,
      levels: [15],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Arcane Charge",
          nameFr: "Charge arcanique",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you use your Action Surge, you can teleport up to 30 feet to an unoccupied space you can see.",
          shortDescriptionFr:
            "Lorsque vous utilisez votre Sursaut d'activité, vous pouvez vous téléporter jusqu'à 30 pieds vers un espace libre visible.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 15th level, you gain the ability to teleport up to 30 feet to an unoccupied space you can see when you use your Action Surge. You can teleport before or after the additional action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 15, vous pouvez vous téléporter jusqu'à 30 pieds vers un espace libre visible grâce à votre Surtension. Vous pouvez vous téléporter avant ou après l'action supplémentaire.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.IMPROVED_WAR_MAGIC,
      levels: [18],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Improved War Magic",
          nameFr: "Magie de guerre améliorée",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "When you use your action to cast a spell, you can make one weapon attack as a bonus action.",
          shortDescriptionFr:
            "Lorsque vous utilisez votre action pour lancer un sort, vous pouvez effectuer une attaque d'arme comme action bonus.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 18th level, when you use your action to cast a spell, you can make one weapon attack as a bonus action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 18, lorsque vous utilisez votre action pour lancer un sort, vous pouvez effectuer une attaque d'arme en tant qu'action bonus.",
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
          "The archetypal Eldritch Knight combines the martial mastery common to all fighters with a careful study of magic. Eldritch Knights use magical techniques similar to those practiced by wizards. They focus their study on two of the eight schools of magic: abjuration and evocation. Abjuration spells grant an Eldritch Knight additional protection in battle, and evocation spells deal damage to many foes at once, extending the fighter's reach in combat. These knights learn a comparatively small number of spells, committing them to memory instead of keeping them in a spellbook.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Le Chevalier Eldritch archétypal allie la maîtrise martiale commune à tous les combattants à une étude approfondie de la magie. Il utilise des techniques magiques similaires à celles des sorciers. Il concentre son étude sur deux des huit écoles de magie : l'abjuration et l'évocation. Les sorts d'abjuration confèrent au Chevalier Eldritch une protection supplémentaire au combat, tandis que les sorts d'évocation infligent des dégâts à plusieurs ennemis simultanément, augmentant ainsi sa portée. Ces chevaliers apprennent un nombre relativement restreint de sorts, les mémorisant plutôt que de les conserver dans un grimoire.",
        ],
      },
    ],
  },
};
