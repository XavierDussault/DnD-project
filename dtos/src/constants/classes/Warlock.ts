import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { PactBoon } from "~dtos/enums/pact-boon";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import {
  filterPreciseLevelsSpells,
  filterSpellClass,
} from "~dtos/utils/spellsUtils";
import { ARCANE_FOCUSES_2014 } from "../equipment/2014_rules/arcane-focus-2014";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import {
  ARCANA,
  DECEPTION,
  HISTORY,
  INTIMIDATION,
  INVESTIGATION,
  NATURE,
  RELIGION,
} from "../skills";
import { ALL_SPELLS } from "../spells/spell";
import { WARLOCK_SUBCLASSES } from "../subClasses/Warlock/warlock-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getEldritchInvocationsActionGrants,
} from "../utils/classes-utils";

export const WARLOCK_2014: CharacterClass = {
  type: ClassName.WARLOCK,
  descriptionEn:
    "A wielder of magic that is derived from a bargain with an extraplanar entity",
  descriptionFr:
    "Un porteur de magie issue d'un marché avec une entité extraplanaire",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/12/636336422983071263.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 8,
  primaryAbility: Ability.CHARISMA,
  proficiencies: {
    savingThrows: [Ability.WISDOM, Ability.CHARISMA],
    armor: [ArmorType.LIGHT],
    weapons: [WeaponCategory.SIMPLE],
    tools: [],
    skills: {
      types: [
        ARCANA,
        DECEPTION,
        HISTORY,
        INTIMIDATION,
        INVESTIGATION,
        NATURE,
        RELIGION,
      ],
      maxOptions: 2,
    },
    languages: [],
  },
  multiclassRequirements: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellCastingMethod: "learned",
  subclasses: WARLOCK_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            quantity: 1,
            requireProficiency: false,
            en: "a light crossbow and 20 bolts",
            fr: "une arbalète légère et 20 carreaux",
            bundleItems: [
              { name: WeaponGroupName.LIGHT_CROSSBOW, quantity: 1 },
              { name: EquipmentName.CROSSBOW_BOLTS, quantity: 20 },
            ],
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "any simple weapon",
            fr: "n'importe quelle arme courante",
            choices: {
              type: "weapons",
              isInfinite: false,
              section: "equipment",
              options: BASE_WEAPONS_2014.filter(
                (weapon) =>
                  weapon.weaponGroup.category === WeaponCategory.SIMPLE,
              ).map((weapon) => ({
                text: weapon.name,
                value: weapon.name,
              })),
              upgrades: { times: 1 },
            },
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
            name: EquipmentName.DUNGEONEERS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "a dungeoneer's pack",
            fr: "un paquetage d'exploration souterraine",
          },
        ],
        [
          {
            quantity: 1,
            en: "a leather armor, any simple weapon, and two daggers",
            fr: "une armure en cuir, n'importe quelle arme simple, et deux dagues",
            requireProficiency: false,
            bundleItems: [
              { name: ArmorCategoryName.LEATHER, quantity: 1 },
              {
                choices: {
                  type: "weapons",
                  isInfinite: false,
                  section: "equipment",
                  options: BASE_WEAPONS_2014.filter(
                    (weapon) =>
                      weapon.weaponGroup.category === WeaponCategory.SIMPLE,
                  ).map((weapon) => ({
                    text: weapon.name,
                    value: weapon.name,
                  })),
                  upgrades: { times: 1 },
                },
              },
              { name: WeaponGroupName.DAGGER, quantity: 2 },
            ],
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
        values: [2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
      },
      {
        key: "spells",
        title: {
          fr: "Sorts connus",
          en: "Spells Known",
        },
        values: [
          2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15,
          15,
        ],
      },
      {
        key: "spellsSlots",
        title: {
          fr: "Emplacement de sorts",
          en: "Spell Slots",
        },
        values: [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4],
      },
      {
        key: "slotLevel",
        title: {
          fr: "Niveu d'emplacement",
          en: "Slot Level",
        },
        values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
      },
      {
        key: "invocations",
        title: {
          fr: "Invocations apprises",
          en: "Invocations Known",
        },
        values: [0, 2, 2, 2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8],
      },
    ],
  },
  features: [
    {
      name: ClassFeatureName.SUBCLASS,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 1st level, you have struck a bargain with an otherworldly being of your choice. Your choice grants you features at 1st level and again at 6th, 10th, and 14th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 1, vous avez conclu un marché avec un être d'un autre monde de votre choix. Votre choix vous confère des fonctionnalités au niveau 1, puis aux niveaux 6, 10 et 14.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.PACT_MAGIC,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Your arcane research and the magic bestowed on you by your patron have given you facility with spells.",
            ],
          },
          {
            title: "Cantrips",
            content: [
              "You know two cantrips of your choice from the warlock spell list. You learn additional warlock cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Warlock table.",
            ],
          },
          {
            title: "Spells Slots",
            content: [
              "The Warlock table shows how many spell slots you have to cast your warlock spells of 1st through 5th level. The table also shows what the level of those slots is; all of your spell slots are the same level. To cast one of your warlock spells of 1st level or higher, you must expend a spell slot. You regain all expended Pact Magic spell slots when you finish a short or long rest.",
              "For example, when you are 5th level, you have two 3rd-level spell slots. To cast the 1st-level spell witch bolt, you must spend one of those slots, and you cast it as a 3rd-level spell.",
            ],
          },
          {
            title: "Spells Known of 1st Level and Higher",
            content: [
              "You know two 1st-level spells of your choice from the warlock spell list.",
              "The Spells Known column of the Warlock table shows when you learn more warlock spells of your choice of 1st level and higher. A spell you choose must be of a level no higher than what’s shown in the table’s Slot Level column for your level. When you reach 6th level, for example, you learn a new warlock spell, which can be 1st, 2nd, or 3rd level.",
              "Additionally, when you gain a level in this class, you can choose one of the warlock spells you know and replace it with another spell from the warlock spell list, which also must be of a level for which you have spell slots.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "Charisma is your spellcasting ability for your warlock spells, so you use your Charisma whenever a spell refers to your spellcasting ability. In addition, you use your Charisma modifier when setting the saving throw DC for a warlock spell you cast and when making an attack roll with one.",
              "<strong>Spell save DC</strong> = 8 + your proficiency bonus + your Charisma modifier",
              "<strong>Spell attack modifier</strong> = your proficiency bonus + your Charisma modifier",
            ],
          },
          {
            title: "Spellcasting Focus",
            content: [
              "You can use an arcane focus as a spellcasting focus for your warlock spells.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Un événement de votre passé, ou de la vie d'un parent ou d'un ancêtre, a laissé sur vous une marque indélébile, vous imprégnant d'une magie arcanique. Cette source de magie, quelle que soit son origine, alimente vos sortilèges.",
            ],
          },
          {
            title: "Tours de magie",
            content: [
              "Au niveau 1, vous connaissez quatre tours de magie de démoniste de votre choix dans la liste des sorts de démoniste. Vous apprenez des petits sorts de démoniste supplémentaires de votre choix aux niveaux supérieurs, comme indiqué dans la colonne Cantrips connus du tableau des démonistes.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "Le tableau des démonistes indique le nombre d'emplacements de sorts dont vous disposez pour lancer vos sorts de démoniste du niveau 1 au 5ème. Le tableau indique également le niveau de ces emplacements ; tous vos emplacements de sorts sont du même niveau. Pour lancer un de vos démonistes sorts de 1er niveau ou supérieur, vous devez dépenser un emplacement de sort. Vous récupérez tous les emplacements de sorts de Magie du Pacte dépensés lorsque vous terminez un court ou long repos.",
              "Par exemple, lorsque vous êtes de niveau 5, vous disposez de deux emplacements de sort de niveau 3. Pour lancer le sort éclair de sorcière de niveau 1, vous devez dépenser un de ces emplacements, et vous le lancez comme un sort de niveau 3.",
            ],
          },
          {
            title: "Sorts connus de niveau 1 ou plus",
            content: [
              "Vous connaissez deux sorts de niveau 1 de votre choix dans la liste des sorts de démoniste.",
              "La colonne Sorts connus du tableau Démoniste indique quand vous apprenez plus de sorts de démoniste de votre choix de niveau 1 et supérieur. Un sort que vous choisissez doit être d'un niveau ne dépassant pas celui indiqué dans la colonne Niveau d'emplacement du tableau pour votre niveau. Quand vous atteignez le niveau 6, par exemple vous apprenez un nouveau sort de démoniste, qui peut être du niveau 1, 2 ou 3.",
              "De plus, lorsque vous gagnez un niveau dans cette classe, vous pouvez choisir l'un des sorts de démoniste que vous connaissez et le remplacer par un autre sort de la liste des sorts de démoniste, qui doit également être d'un niveau pour lequel vous disposez d'emplacements de sorts.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "Le Charisme est votre capacité de lancement de sorts pour vos sorts de démoniste, vous utilisez donc votre Charisme chaque fois qu'un sort fait référence à votre capacité de lancement de sorts. De plus, vous utilisez votre modificateur de Charisme lorsque vous définissez le DC du jet de sauvegarde pour un sort de démoniste que vous lancez et lorsque vous effectuez une attaque. roulez avec un.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur de Charisme",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur de Charisme",
            ],
          },
          {
            title: "Concentration pour lancer des sorts",
            content: [
              "Vous pouvez utiliser un Focus arcanique comme focus de lancement de sorts pour vos sorts de démoniste.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.ELDRITCH_INVOCATIONS,
      levels: [2],
      actionGrants: getEldritchInvocationsActionGrants(),
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "In your study of occult lore, you have unearthed eldritch invocations, fragments of forbidden knowledge that imbue you with an abiding magical ability.",
              "At 2nd level, you gain two eldritch invocations of your choice. When you gain certain warlock levels, you gain additional invocations of your choice, as shown in the Invocations Known column of the Warlock table.",
              "Additionally, when you gain a level in this class, you can choose one of the invocations you know and replace it with another invocation that you could learn at that level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dans votre étude des connaissances occultes, vous avez découvert des invocations surnaturelles, des fragments de connaissances interdites qui vous confèrent une capacité magique permanente.",
              "Au niveau 2, vous gagnez deux invocations surnaturelles de votre choix. Lorsque vous gagnez certains niveaux de démoniste, vous gagnez des invocations supplémentaires de votre choix, comme indiqué dans la colonne Invocations connues de la table des Démonistes.",
              "De plus, lorsque vous gagnez un niveau dans cette classe, vous pouvez choisir une des invocations que vous connaissez et la remplacer par une autre invocation que vous pourriez apprendre à ce niveau.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.PACT_BOON,
      levels: [3],
      options: [
        {
          section: "classSelection",
          type: "pactBoon",
          isInfinite: false,
          options: Object.values(PactBoon).map((boon) => ({
            text: boon,
            value: boon,
          })),
          upgrades: { level: 0, times: 1 },
        },
      ],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Create Pact Weapon",
          nameFr: "Créer une arme de pacte",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to create a pact weapon in your empty hand. You can choose the form that this melee weapon takes each time you create it (see chapter 5 for weapon options). You are proficient with it while you wield it. This weapon counts as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour créer une arme de pacte dans votre main vide. Vous pouvez choisir la forme que prend cette arme de mêlée à chaque fois que vous la créez (voir le chapitre 5 pour les options d'armes). Vous êtes compétent avec elle tant que vous la maniez. Cette arme est considérée comme magique pour surmonter la résistance et l'immunité aux attaques et aux dégâts non magiques.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 3rd level, your otherworldly patron bestows a gift upon you for your loyal service. You gain one of the following features of your choice.",
            ],
          },
          {
            title: "Pact of the Chain",
            content: [
              "You learn the Find Familiar spell and can cast it as a ritual. The spell doesn’t count against your number of spells known.",
              "When you cast the spell, you can choose one of the normal forms for your familiar or one of the following special forms: imp, pseudodragon, quasit, or sprite.",
              "Additionally, when you take the Attack action, you can forgo one of your own attacks to allow your familiar to make one attack of its own with its reaction.",
            ],
          },
          {
            title: "Pact of the Blade",
            content: [
              "You can use your action to create a Pact weapon in your empty hand. You can choose the form that this melee weapon takes each time you create it (see chapter 5 for weapon options). You are proficient with it while you wield it. This weapon counts as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage.",
              "Your pact weapon disappears if it is more than 5 feet away from you for 1 minute or more. It also disappears if you use this feature again, if you dismiss the weapon (no action required), or if you die.",
              "You can transform one magic weapon into your pact weapon by performing a special ritual while you hold the weapon. You perform the ritual over the course of 1 hour, which can be done during a short rest. You can then dismiss the weapon, shunting it into an extradimensional space, and it appears whenever you create your pact weapon thereafter. You can’t affect an artifact or a sentient weapon in this way. The weapon ceases being your pact weapon if you die, if you perform the 1-hour ritual on a different weapon, or if you use a 1-hour ritual to break your bond to it. The weapon appears at your feet if it is in the extradimensional space when the bond breaks.",
            ],
          },
          {
            title: "Pact of the Tome",
            content: [
              "Your patron gives you a grimoire called a Book of Shadows. When you gain this feature, choose three cantrips from any class’s spell list (the three needn’t be from the same list). While the book is on your person, you can cast those cantrips at will. They don’t count against your number of cantrips known. If they don’t appear on the warlock spell list, they are nonetheless warlock spells for you.",
              "If you lose your Book of Shadows, you can perform a 1-hour ceremony to receive a replacement from your patron. This ceremony can be performed during a short or long rest, and it destroys the previous book. The book turns to ash when you die.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, votre patron d'un autre monde vous offre un cadeau pour vos loyaux services. Vous obtenez l'une des caractéristiques suivantes de votre choix.",
            ],
          },
          {
            title: "Pacte de la chaîne",
            content: [
              "Vous apprenez le sort de recherche de familier et pouvez le lancer comme un rituel. Le sort ne compte pas dans votre nombre de sorts connus.",
              "Lorsque vous lancez le sort, vous pouvez choisir l'une des formes normales de votre familier ou l'une des formes spéciales suivantes : diablotin, pseudodragon, quasit ou sprite.",
              "De plus, lorsque vous effectuez l'action Attaque, vous pouvez renoncer à l'une de vos propres attaques pour permettre à votre familier de lancer sa propre attaque avec sa réaction.",
            ],
          },
          {
            title: "Pacte de la lame",
            content: [
              "Vous pouvez utiliser votre action pour créer une arme du pacte dans votre main vide. Vous pouvez choisir la forme que prend cette arme de mêlée à chaque fois que vous la créez (voir le chapitre 5 pour les options d'armes). Vous la maîtrisez pendant que vous la maniez. Cette arme est considérée comme magique dans le but de vaincre la résistance et l'immunité aux attaques et dégâts non magiques.",
              "Votre arme de pacte disparaît si elle se trouve à plus de 5 pieds de vous pendant 1 minute ou plus. Elle disparaît également si vous utilisez à nouveau cette fonctionnalité, si vous rejetez l'arme (aucune action requise) ou si vous mourez.",
              "Vous pouvez transformer une arme magique en arme de votre pacte en effectuant un rituel spécial pendant que vous tenez l'arme. Vous effectuez le rituel pendant 1 heure, ce qui peut être fait pendant un court repos. Vous pouvez ensuite renvoyer l'arme, en dérivant dans un espace extradimensionnel, et il apparaît chaque fois que vous créez votre arme de pacte par la suite. Vous ne pouvez pas affecter un artefact ou une arme sensible de cette manière. L'arme cesse d'être votre arme de pacte si vous mourez, si vous effectuez l'heure. rituel sur une autre arme, ou si vous utilisez un rituel d'une heure pour rompre votre lien avec elle. L'arme apparaît à vos pieds si elle se trouve dans l'espace extradimensionnel lorsque le lien se rompt.",
            ],
          },
          {
            title: "Pacte du grimoire",
            content: [
              "Votre patron vous donne un grimoire appelé Livre des Ombres. Lorsque vous obtenez cette fonctionnalité, choisissez trois tours de magie dans la liste de sorts de n'importe quelle classe (les trois ne doivent pas nécessairement provenir de la même liste). Tant que le livre est sur vous, vous pouvez lancez ces tours de magie à volonté. Ils ne comptent pas dans votre nombre de tours de magie connus. S'ils n'apparaissent pas dans la liste des sorts de démoniste, ce sont néanmoins des sorts de démoniste pour vous.",
              "Si vous perdez votre Livre des Ombres, vous pouvez effectuer une cérémonie d'une heure pour recevoir un remplaçant de votre mécène. Cette cérémonie peut être effectuée pendant un court ou long repos, et elle détruit le livre précédent. Le livre se transforme en cendres lorsque vous mourez.",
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
      name: ClassFeatureName.MYSTIC_ARCANUM,
      levels: [11],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "spell",
          options: ALL_SPELLS.filter(
            (spell) =>
              filterPreciseLevelsSpells(spell, [6]) &&
              filterSpellClass(spell, ClassName.WARLOCK),
          ).map((spell) => ({
            text: spell.name,
            value: spell.name,
            className: ClassName.WARLOCK,
            descriptionEn: spell.descriptionEn,
            descriptionFr: spell.descriptionFr,
          })),
          upgrades: { level: 0, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 11th level, your patron bestows upon you a magical secret called an arcanum. Choose one 6th-level spell from the warlock spell list as this arcanum.",
              "You can cast your arcanum spell once without expending a spell slot. You must finish a long rest before you can do so again.",
              "At higher levels, you gain more warlock spells of your choice that can be cast in this way: one 7th-level spell at 13th level, one 8th-level spell at 15th level, and one 9th-level spell at 17th level. You regain all uses of your Mystic Arcanum when you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 11, votre patron vous confère un secret magique appelé arcane. Choisissez un sort de niveau 6 dans la liste des sorts du démoniste comme arcane.",
              "Vous pouvez lancer votre sort d'arcane une fois sans dépenser d'emplacement de sort. Vous devez terminer un long repos avant de pouvoir le refaire.",
              "Aux niveaux supérieurs, vous gagnez davantage de sorts de démoniste de votre choix qui peuvent être lancés de cette manière : un sort de niveau 7 au niveau 13, un sort de niveau 8 au niveau 15 et un sort de niveau 9 au niveau 17. Vous retrouvez toutes les utilisations de votre Arcane mystique lorsque vous terminez un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.MYSTIC_ARCANUM,
      levels: [13],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "spell",
          options: ALL_SPELLS.filter(
            (spell) =>
              filterPreciseLevelsSpells(spell, [7]) &&
              filterSpellClass(spell, ClassName.WARLOCK),
          ).map((spell) => ({
            text: spell.name,
            value: spell.name,
            className: ClassName.WARLOCK,
            descriptionEn: spell.descriptionEn,
            descriptionFr: spell.descriptionFr,
          })),
          upgrades: { level: 0, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 13th level, your patron bestows upon you a magical secret called an arcanum. Choose one 7th-level spell from the warlock spell list as this arcanum.",
              "You can cast your arcanum spell once without expending a spell slot. You must finish a long rest before you can do so again.",
              "At higher levels, you gain more warlock spells of your choice that can be cast in this way: one 8th-level spell at 15th level, and one 9th-level spell at 17th level. You regain all uses of your Mystic Arcanum when you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 13, votre patron vous confère un secret magique appelé arcane. Choisissez un sort de niveau 7 dans la liste des sorts du démoniste comme arcane.",
              "Vous pouvez lancer votre sort d'arcane une fois sans dépenser d'emplacement de sort. Vous devez terminer un long repos avant de pouvoir le refaire.",
              "Aux niveaux supérieurs, vous gagnez plus de sorts de démoniste de votre choix qui peuvent être lancés de cette manière : un sort de niveau 8 au niveau 15 et un sort de niveau 9 au niveau 17. Vous récupérez toutes les utilisations de votre Arcane mystique lorsque vous terminez un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.MYSTIC_ARCANUM,
      levels: [15],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "spell",
          options: ALL_SPELLS.filter(
            (spell) =>
              filterPreciseLevelsSpells(spell, [8]) &&
              filterSpellClass(spell, ClassName.WARLOCK),
          ).map((spell) => ({
            text: spell.name,
            value: spell.name,
            className: ClassName.WARLOCK,
            descriptionEn: spell.descriptionEn,
            descriptionFr: spell.descriptionFr,
          })),
          upgrades: { level: 0, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 15th level, your patron bestows upon you a magical secret called an arcanum. Choose one 8th-level spell from the warlock spell list as this arcanum.",
              "You can cast your arcanum spell once without expending a spell slot. You must finish a long rest before you can do so again.",
              "At 17th level, you gain a 9th-level warlock spell of your choice that can be cast in this way. You regain all uses of your Mystic Arcanum when you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 15, votre patron vous confère un secret magique appelé arcane. Choisissez un sort de niveau 8 dans la liste des sorts du démoniste comme arcane.",
              "Vous pouvez lancer votre sort d'arcane une fois sans dépenser d'emplacement de sort. Vous devez terminer un long repos avant de pouvoir le refaire.",
              "Au niveau 17, vous obtenez un sort de démoniste de niveau 9 de votre choix qui peut être lancé de cette manière. Vous récupérez toutes les utilisations de votre Arcane mystique lorsque vous terminez un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.MYSTIC_ARCANUM,
      levels: [17],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "spell",
          options: ALL_SPELLS.filter(
            (spell) =>
              filterPreciseLevelsSpells(spell, [9]) &&
              filterSpellClass(spell, ClassName.WARLOCK),
          ).map((spell) => ({
            text: spell.name,
            value: spell.name,
            className: ClassName.WARLOCK,
            descriptionEn: spell.descriptionEn,
            descriptionFr: spell.descriptionFr,
          })),
          upgrades: { level: 0, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 17th level, your patron bestows upon you a magical secret called an arcanum. Choose one 9th-level spell from the warlock spell list as this arcanum.",
              "You can cast your arcanum spell once without expending a spell slot. You must finish a long rest before you can do so again.",
              "You regain all uses of your Mystic Arcanum when you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, votre patron vous confère un secret magique appelé arcane. Choisissez un sort de niveau 9 dans la liste des sorts du démoniste comme arcane.",
              "Vous pouvez lancer votre sort d'arcane une fois sans dépenser d'emplacement de sort. Vous devez terminer un long repos avant de pouvoir le refaire.",
              "Vous récupérez toutes les utilisations de votre Arcane mystique lorsque vous terminez un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.ELDRITCH_MASTER,
      levels: [20],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Eldritch Master",
          nameFr: "Maître de l'occulte",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You can spend 1 minute entreating your patron for aid to regain all your expended spell slots from your Pact Magic feature. Once you regain spell slots with this feature, you must finish a long rest before you can do so again.",
          shortDescriptionFr:
            "Vous pouvez passer 1 minute à implorer votre patron de l'aide pour récupérer tous vos emplacements de sorts dépensés grâce à votre fonction Pacte Magique. Une fois que vous avez regagner des emplacements de sorts avec cette fonctionnalité, vous devez terminer un long repos avant de pouvoir le refaire.",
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
              "At 20th level, you can draw on your inner reserve of mystical power while entreating your patron to regain expended spell slots. You can spend 1 minute entreating your patron for aid to regain all your expended spell slots from your Pact Magic feature. Once you regain spell slots with this feature, you must finish a long rest before you can do so again.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous pouvez puiser dans votre réserve intérieure de pouvoir mystique tout en suppliant votre patron de récupérer les emplacements de sorts dépensés. Vous pouvez passer 1 minute à implorer votre patron de l'aide pour récupérer tous vos emplacements de sorts dépensés grâce à votre fonction Pacte Magique. Une fois que vous avez regagner des emplacements de sorts avec cette fonctionnalité, vous devez terminer un long repos avant de pouvoir le refaire.",
            ],
          },
        ],
      },
    },
  ],
};
