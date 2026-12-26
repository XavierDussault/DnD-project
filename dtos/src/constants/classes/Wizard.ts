import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { WeaponGroupName } from "~dtos/enums/equipment/weapon-classification";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import { ARCANE_FOCUSES_2014 } from "../equipment/2014_rules/arcane-focus-2014";
import {
  ARCANA,
  HISTORY,
  INSIGHT,
  INVESTIGATION,
  MEDICINE,
  RELIGION,
} from "../skills";
import { WIZARD_SUBCLASSES } from "../subClasses/Wizard/wizard-subclasses";
import { getAbilityScoresImprovementBaseOptions } from "../utils/classes-utils";
import { FULLCASTER_SPELL_SLOTS } from "./spellSlots";

export const WIZARD_2014: CharacterClass = {
  type: ClassName.WIZARD,
  descriptionEn:
    "A scholarly magic-user capable of manipulating the structures of reality",
  descriptionFr:
    "Un utilisateur de magie érudit capable de manipuler les structures de la réalité",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/11/636336418370446635.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 6,
  primaryAbility: Ability.INTELLIGENCE,
  proficiencies: {
    savingThrows: [Ability.INTELLIGENCE, Ability.WISDOM],
    armor: [],
    weapons: [
      WeaponGroupName.DAGGER,
      WeaponGroupName.DART,
      WeaponGroupName.SLING,
      WeaponGroupName.QUARTERSTAFF,
      WeaponGroupName.LIGHT_CROSSBOW,
    ],
    tools: [],
    skills: {
      types: [ARCANA, HISTORY, INSIGHT, INVESTIGATION, MEDICINE, RELIGION],
      maxOptions: 2,
    },
    languages: [],
  },
  multiclassRequirements: Ability.INTELLIGENCE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellCastingMethod: "spellbook",
  subclasses: WIZARD_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            quantity: 1,
            requireProficiency: false,
            en: "a quarterstaff",
            fr: "un bâton",
            name: WeaponGroupName.QUARTERSTAFF,
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "a dagger",
            fr: "une dague",
            name: WeaponGroupName.DAGGER,
          },
        ],
        [
          {
            name: EquipmentName.COMPONENT_POUCH,
            quantity: 1,
            requireProficiency: false,
            en: "a component pouch",
            fr: "une sacoche à composantes",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "an arcane focus",
            fr: "un focus arcanique",
            choices: {
              type: "arcaneFocuses",
              isInfinite: false,
              section: "equipment",
              options: ARCANE_FOCUSES_2014.map((focus) => ({
                text: focus.name,
                value: focus.name,
              })),
              upgrades: { times: 1 },
            },
          },
        ],
        [
          {
            name: EquipmentName.SCHOLARS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "a scholar's pack",
            fr: "un paquetage d'érudit",
          },
          {
            name: EquipmentName.EXPLORERS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "an explorer's pack",
            fr: "un paquetage d'explorateur",
          },
        ],
        [
          {
            quantity: 1,
            en: "a spellbook",
            fr: "un grimoire",
            requireProficiency: false,
            name: EquipmentName.SPELLBOOK,
          },
        ],
      ],
    },
    gold: { diceAmount: 4, multiplied: true },
  },
  table: {
    columns: [
      {
        key: "cantrips",
        title: {
          fr: "Tours de magie",
          en: "Cantrips Known",
        },
        values: [3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
      },
    ],
    spellsSlotsColumns: FULLCASTER_SPELL_SLOTS,
  },
  features: [
    {
      name: ClassFeatureName.SPELLCASTING,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "As a student of arcane magic, you have a spellbook containing spells that show the first glimmerings of your true power.",
            ],
          },
          {
            title: "Cantrips",
            content: [
              "At 1st level, you know three cantrips of your choice from the wizard spell list. You learn additional wizard cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Wizard table.",
            ],
          },
          {
            title: "Spellbook",
            content: [
              "At 1st level, you have a spellbook containing six 1st-level wizard spells of your choice. Your spellbook is the repository of the wizard spells you know, except your cantrips, which are fixed in your mind.",
            ],
          },
          {
            title: "Preparing and Casting Spells",
            content: [
              "The Wizard table shows how many spell slots you have to cast your wizard spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell’s level or higher. You regain all expended spell slots when you finish a long rest.",
              "You prepare the list of wizard spells that are available for you to cast. To do so, choose a number of wizard spells from your spellbook equal to your Intelligence modifier + your wizard level (minimum of one spell). The spells must be of a level for which you have spell slots.",
              "For example, if you’re a 3rd-level wizard, you have four 1st-level and two 2nd-level spell slots. With an Intelligence of 16, your list of prepared spells can include six spells of 1st or 2nd level, in any combination, chosen from your spellbook. If you prepare the 1st-level spell magic missile, you can cast it using a 1st-level or a 2nd-level slot. Casting the spell doesn’t remove it from your list of prepared spells.",
              "You can change your list of prepared spells when you finish a long rest. Preparing a new list of wizard spells requires time spent studying your spellbook and memorizing the incantations and gestures you must make to cast the spell: at least 1 minute per spell level for each spell on your list.",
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
          {
            title: "Ritual Casting",
            content: [
              "You can cast any wizard spell you know as a ritual if that spell has the ritual tag and you have the spell in your spellbook. You don’t need to have the spell prepared.",
            ],
          },
          {
            title: "Spellcasting Focus",
            content: [
              "You can use an arcane focus as a spellcasting focus for your wizard spells.",
            ],
          },
          {
            title: "Learning Spells of 1st Level and Higher",
            content: [
              "Each time you gain a wizard level, you can add two wizard spells of your choice to your spellbook for free. Each of these spells must be of a level for which you have spell slots, as shown on the Wizard table. On your adventures, you might find other spells that you can add to your spellbook.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "En tant qu'étudiant en magie arcanique, vous disposez d'un livre de sorts contenant des sorts qui montrent les premières lueurs de votre véritable pouvoir.",
            ],
          },
          {
            title: "Tours de magie",
            content: [
              "Au niveau 1, vous connaissez trois tours de magie de votre choix dans la liste des sorts du magicien. Vous apprenez des tours de magie supplémentaires de votre choix aux niveaux supérieurs, comme indiqué dans la colonne Cantrips connus du tableau des magiciens.",
            ],
          },
          {
            title: "Livre de sorts",
            content: [
              "Au niveau 1, vous disposez d'un livre de sorts contenant six sorts de magicien de niveau 1 de votre choix. Votre livre de sorts est le référentiel des sorts de magicien que vous connaissez, à l'exception de vos tours de magie, qui sont fixés dans votre esprit.",
            ],
          },
          {
            title: "Préparer et lancer des sorts",
            content: [
              "Le tableau des magiciens indique le nombre d'emplacements de sorts dont vous disposez pour lancer vos sorts de magicien de niveau 1 et supérieur. Pour lancer l'un de ces sorts, vous devez dépenser un emplacement du niveau du sort ou supérieur. Vous récupérez tous les emplacements de sorts dépensés lorsque vous avez terminé. un long repos.",
              "Vous préparez la liste des sorts de magicien que vous pouvez lancer. Pour cela, choisissez dans votre grimoire un nombre de sorts de magicien égal à votre modificateur d'Intelligence + votre niveau de magicien (au minimum un sort). Les sorts doivent être de un niveau pour lequel vous disposez d'emplacements de sorts.",
              "Par exemple, si vous êtes un magicien de niveau 3, vous disposez de quatre emplacements de sorts de niveau 1 et de deux emplacements de sorts de niveau 2. Avec une Intelligence de 16, votre liste de sorts préparés peut inclure six sorts de niveau 1 ou 2, en n'importe quelle combinaison, choisie dans votre livre de sorts. Si vous préparez le missile magique de sort de niveau 1, vous pouvez le lancer en utilisant un emplacement de niveau 1 ou 2. Lancer le sort ne le supprime pas de votre liste de sorts préparés. ",
              "Vous pouvez modifier votre liste de sorts préparés lorsque vous terminez un long repos. Préparer une nouvelle liste de sorts de magicien nécessite du temps passé à étudier votre grimoire et à mémoriser les incantations et les gestes que vous devez effectuer pour lancer le sort : au moins 1 minute par niveau de sort. pour chaque sort de votre liste.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "L'Intelligence est votre capacité de lancement de sorts pour vos sorts de magicien, puisque vous apprenez vos sorts grâce à une étude et une mémorisation dédiées. Vous utilisez votre Intelligence chaque fois qu'un sort fait référence à votre capacité de lancement de sorts. De plus, vous utilisez votre modificateur d'Intelligence lors de la définition du DC du jet de sauvegarde pour un sort de magicien que vous lancez et lorsque vous effectuez un jet d'attaque avec un sort.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur d'Intelligence",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur d'Intelligence",
            ],
          },
          {
            title: "Lancement de rituel",
            content: [
              "Vous pouvez lancer n'importe quel sort de magicien que vous connaissez comme rituel si ce sort porte l'étiquette rituelle et que vous l'avez dans votre livre de sorts. Vous n'avez pas besoin de préparer le sort.",
            ],
          },
          {
            title: "Concentration pour lancer des sorts",
            content: [
              "Vous pouvez utiliser un Focus arcanique comme focus de lancement de sorts pour vos sorts de magicien.",
            ],
          },
          {
            title: "Sorts connus de niveau 1 ou plus",
            content: [
              "Chaque fois que vous gagnez un niveau de magicien, vous pouvez ajouter gratuitement deux sorts de magicien de votre choix à votre grimoire. Chacun de ces sorts doit être d'un niveau pour lequel vous disposez d'emplacements de sorts, comme indiqué sur le tableau des magiciens. Dans vos aventures , vous trouverez peut-être d'autres sorts que vous pourrez ajouter à votre grimoire.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.ARCANE_RECOVERY,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Arcane Recovery",
          nameFr: "Restauration arcanique",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You have learned to regain some of your magical energy by studying your spellbook. Once per day when you finish a short rest, you can choose expended spell slots to recover. The spell slots can have a combined level that is equal to or less than half your wizard level (rounded up), and none of the slots can be 6th level or higher.",
          shortDescriptionFr:
            "Vous avez appris à récupérer une partie de votre énergie magique en étudiant votre livre de sorts. Une fois par jour, lorsque vous terminez un court repos, vous pouvez choisir des emplacements de sorts dépensés à récupérer. Les emplacements de sorts peuvent avoir un niveau combiné égal ou inférieur à la moitié de votre niveau de magicien (arrondi au supérieur), et aucun des emplacements ne peut être de niveau 6 ou supérieur.",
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
              "You have learned to regain some of your magical energy by studying your spellbook. Once per day when you finish a short rest, you can choose expended spell slots to recover. The spell slots can have a combined level that is equal to or less than half your wizard level (rounded up), and none of the slots can be 6th level or higher.",
              "For example, if you’re a 4th-level wizard, you can recover up to two levels worth of spell slots. You can recover either a 2nd-level spell slot or two 1st-level spell slots.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Vous avez appris à récupérer une partie de votre énergie magique en étudiant votre livre de sorts. Une fois par jour, lorsque vous terminez un court repos, vous pouvez choisir des emplacements de sorts dépensés à récupérer. Les emplacements de sorts peuvent avoir un niveau combiné égal ou inférieur à la moitié de votre niveau d'assistant (arrondi au supérieur), et aucun des emplacements ne peut être de niveau 6 ou supérieur.",
              "Par exemple, si vous êtes un magicien de niveau 4, vous pouvez récupérer jusqu'à deux niveaux d'emplacements de sorts. Vous pouvez récupérer soit un emplacement de sorts de niveau 2, soit deux emplacements de sorts de niveau 1.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SUBCLASS,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you reach 2nd level, you choose an arcane tradition, shaping your practice of magic.",
              "Your choice grants you features at 2nd level and again at 6th, 10th, and 14th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous atteignez le niveau 2, vous choisissez une tradition arcanique, façonnant votre pratique de la magie.",
              "Votre choix vous accorde des fonctionnalités au niveau 2, puis aux niveaux 6, 10 et 14.",
            ],
          },
        ],
      },
    },
    {
      ...getAbilityScoresImprovementBaseOptions(),
      levels: [4, 8, 12, 16, 19],
    },
    {
      name: ClassFeatureName.SPELL_MASTERY,
      levels: [18],
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "spellMastery",
          options: [],
          upgrades: { level: 0, times: 1 },
        },
        {
          isInfinite: false,
          section: "classSelection",
          type: "spellMastery",
          options: [],
          upgrades: { level: 0, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 18th level, you have achieved such mastery over certain spells that you can cast them at will. Choose a 1st-level wizard spell and a 2nd-level wizard spell that are in your spellbook. You can cast those spells at their lowest level without expending a spell slot when you have them prepared. If you want to cast either spell at a higher level, you must expend a spell slot as normal.",
              "By spending 8 hours in study, you can exchange one or both of the spells you chose for different spells of the same levels.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 18, vous maîtrisez tellement certains sorts que vous pouvez les lancer à volonté. Choisissez un sort de magicien de niveau 1 et un sort de magicien de niveau 2 qui se trouvent dans votre livre de sorts. Vous pouvez lancer ces sorts à leur niveau le plus bas. sans dépenser un emplacement de sort lorsque vous les avez préparés. Si vous souhaitez lancer l'un ou l'autre sort à un niveau supérieur, vous devez dépenser un emplacement de sort comme d'habitude.",
              "En passant 8 heures en étude, vous pouvez échanger un ou les deux sorts que vous avez choisis contre différents sorts de mêmes niveaux.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SIGNATURE_SPELLS,
      levels: [20],
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "signatureSpell",
          options: [],
          upgrades: { level: 0, times: 2 },
          uses: {
            amount: 1,
            recharge: SlotRecharge.SHORT_REST,
            rechargeAmount: "all",
          },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you reach 20th level, you gain mastery over two powerful spells and can cast them with little effort. Choose two 3rd-level wizard spells in your spellbook as your signature spells. You always have these spells prepared, they don’t count against the number of spells you have prepared, and you can cast each of them once at 3rd level without expending a spell slot. When you do so, you can’t do so again until you finish a short or long rest.",
              "If you want to cast either spell at a higher level, you must expend a spell slot as normal.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous atteignez le niveau 20, vous maîtrisez deux sorts puissants et pouvez les lancer avec peu d'effort. Choisissez deux sorts de magicien de niveau 3 dans votre livre de sorts comme sorts de signature. Vous avez toujours ces sorts préparés, ils ne comptent pas contre le nombre de sorts que vous avez préparés, et vous pouvez lancer chacun d'eux une fois au niveau 3 sans dépenser un emplacement de sort. Lorsque vous le faites, vous ne pouvez plus le faire avant d'avoir terminé un court ou long repos.",
              "Si vous souhaitez lancer l'un ou l'autre sort à un niveau supérieur, vous devez dépenser un emplacement de sort comme d'habitude.",
            ],
          },
        ],
      },
    },
  ],
};
