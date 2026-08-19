import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import {
  WeaponCategory,
  WeaponGroupName,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import { HOLY_SYMBOLS_2014 } from "../equipment/2014_rules/holy-symbol-2014";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import {
  ATHLETICS,
  INSIGHT,
  INTIMIDATION,
  MEDICINE,
  PERSUASION,
  RELIGION,
} from "../skills";
import { PALADIN_SUBLASSES } from "../subClasses/Paladin/paladin-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getChargesFromModifier,
  getFightingStyleInformations,
  getLayOnHandPool,
} from "../utils/classes-utils";
import { HALFCASTER_SPELL_SLOTS } from "./spellSlots";

export const PALADIN_2014: CharacterClass = {
  type: ClassName.PALADIN,
  descriptionEn: "A holy warrior bound to a sacred oath",
  descriptionFr: "Un saint guerrier lié par un serment sacré",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/6/636336417477714942.jpeg?width=1000&amp;height=1000&amp;fit=bounds&amp;quality=95&amp;auto=webp",
  hitDie: 10,
  primaryAbility: [Ability.STRENGTH, Ability.CHARISMA],
  proficiencies: {
    savingThrows: [Ability.WISDOM, Ability.CHARISMA],
    armor: [
      ArmorType.LIGHT,
      ArmorType.MEDIUM,
      ArmorType.HEAVY,
      ArmorType.SHIELDS,
    ],
    weapons: [WeaponCategory.SIMPLE, WeaponCategory.MARTIAL],
    tools: [],
    skills: {
      types: [ATHLETICS, INSIGHT, INTIMIDATION, MEDICINE, PERSUASION, RELIGION],
      maxOptions: 2,
    },
    languages: [],
  },
  multiclassRequirements: [Ability.STRENGTH, Ability.CHARISMA],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellCastingMethod: "prepared",
  subclasses: PALADIN_SUBLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            quantity: 1,
            requireProficiency: false,
            en: "a martial weapon and a shield",
            fr: "une arme de guerre et un bouclier",
            bundleItems: [
              {
                choices: {
                  type: "weapons",
                  isInfinite: false,
                  section: "equipment",
                  options: BASE_WEAPONS_2014.filter(
                    (weapon) =>
                      weapon.weaponGroup.category === WeaponCategory.MARTIAL,
                  ).map((weapon) => ({
                    text: weapon.name,
                    value: weapon.name,
                  })),
                  upgrades: { times: 1 },
                },
              },
              { name: ArmorCategoryName.SHIELD, quantity: 1 },
            ],
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "two martial weapons",
            fr: "deux armes de guerre",
            choices: {
              type: "weapons",
              isInfinite: false,
              section: "equipment",
              options: BASE_WEAPONS_2014.filter(
                (weapon) =>
                  weapon.weaponGroup.category === WeaponCategory.MARTIAL,
              ).map((weapon) => ({ text: weapon.name, value: weapon.name })),
              upgrades: { times: 2 },
            },
          },
        ],
        [
          {
            name: WeaponGroupName.JAVELIN,
            quantity: 5,
            requireProficiency: false,
            en: "five javelins",
            fr: "cinq javelots",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "any simple melee weapon",
            fr: "n'importe quelle arme courante de corps à corps",
            choices: {
              type: "weapons",
              isInfinite: false,
              section: "equipment",
              options: BASE_WEAPONS_2014.filter(
                (weapon) =>
                  weapon.weaponGroup.category === WeaponCategory.SIMPLE &&
                  weapon.weaponGroup.type === WeaponType.MELEE,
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
            name: EquipmentName.PRIESTS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "a priest's pack",
            fr: "un paquetage d'ecclésiastique",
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
            requireProficiency: false,
            en: "a chain mail and a holy symbol",
            fr: "une cotte de mailles et un symbole sacré",
            bundleItems: [
              { name: ArmorCategoryName.CHAIN_MAIL, quantity: 1 },
              {
                choices: {
                  type: "holySymbols",
                  isInfinite: false,
                  section: "equipment",
                  options: HOLY_SYMBOLS_2014.map((symbol) => ({
                    text: symbol.name,
                    value: symbol.name,
                  })),
                  upgrades: { times: 1 },
                },
              },
            ],
          },
        ],
      ],
    },
    gold: { diceAmount: 5, multiplied: true },
  },
  table: { spellsSlotsColumns: HALFCASTER_SPELL_SLOTS },
  features: [
    {
      name: ClassFeatureName.DIVINE_SENSE,
      levels: [1],
      uses: {
        amount: (character, equippedItems) =>
          getChargesFromModifier(character, Ability.CHARISMA, equippedItems, 1),
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "The presence of strong evil registers on your senses like a noxious odor, and powerful good rings like heavenly music in your ears. As an action, you can open your awareness to detect such forces. Until the end of your next turn, you know the location of any celestial, fiend, or undead within 60 feet of you that is not behind total cover. You know the type (celestial, fiend, or undead) of any being whose presence you sense, but not its identity (the vampire Count Strahd von Zarovich, for instance). Within the same radius, you also detect the presence of any place or object that has been consecrated or desecrated, as with the hallow spell.",
              "You can use this feature a number of times equal to 1 + your Charisma modifier. When you finish a long rest, you regain all expended uses.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "La présence d’un mal puissant s’enregistre sur vos sens comme une odeur nauséabonde, et un bien puissant résonne comme une musique céleste dans vos oreilles. Comme action, vous pouvez ouvrir votre conscience pour détecter de telles forces. Jusqu'à la fin de votre prochain tour, vous connaissez l'emplacement de tout être céleste, démon ou mort-vivant dans un rayon de 60 pieds autour de vous et qui n'est pas à couvert. Vous connaissez le type (céleste, démon ou mort-vivant) de tout être dont vous ressentez la présence, mais pas son identité (le comte vampire Strahd von Zarovich, par exemple). Dans le même rayon, vous détectez également la présence de tout lieu ou objet consacré ou profané, comme avec le sort de sanctification.",
              "Vous pouvez utiliser cette fonctionnalité un nombre de fois égal à 1 + votre modificateur de Charisme. Lorsque vous terminez un long repos, vous récupérez toutes les utilisations dépensées.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.LAY_ON_HANDS,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Lay on Hands",
          nameFr: "Imposition des mains",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you can touch a creature and draw power from the healing pool to restore a number of hit points to that creature, up to the maximum amount remaining in your pool.",
          shortDescriptionFr:
            "Comme action, vous pouvez toucher une créature et tirer de la puissance de la réserve de soins pour redonner un certain nombre de points de vie à cette créature, jusqu'à concurrence du montant maximum restant dans votre réserve.",
          isGranted: true,
        },
      ],
      uses: {
        amount: getLayOnHandPool,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Your blessed touch can heal wounds. You have a pool of healing power that replenishes when you take a long rest. With that pool, you can restore a total number of hit points equal to your paladin level × 5.",
              "As an action, you can touch a creature and draw power from the pool to restore a number of hit points to that creature, up to the maximum amount remaining in your pool.",
              "Alternatively, you can expend 5 hit points from your pool of healing to cure the target of one disease or neutralize one poison affecting it. You can cure multiple diseases and neutralize multiple poisons with a single use of Lay on Hands, expending hit points separately for each one.",
              "This feature has no effect on undead and constructs.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Votre contact béni peut guérir les blessures. Vous disposez d’une réserve de pouvoir de guérison qui se reconstitue lorsque vous prenez un long repos. Avec cette réserve, vous pouvez restaurer un nombre total de points de vie égal à votre niveau de paladin × 5.",
              "Comme action, vous pouvez toucher une créature et tirer de la puissance de la réserve pour redonner un certain nombre de points de vie à cette créature, jusqu'à concurrence du montant maximum restant dans votre réserve.",
              "Alternativement, vous pouvez dépenser 5 points de vie de votre réserve de soins pour guérir la cible d'une maladie ou neutraliser un poison qui l'affecte. Vous pouvez guérir plusieurs maladies et neutraliser plusieurs poisons avec une seule utilisation d’Imposition des mains, en dépensant des points de vie séparément pour chacune.",
              "Cette fonctionnalité n'a aucun effet sur les morts-vivants et les constructions.",
            ],
          },
        ],
      },
    },
    {
      ...getFightingStyleInformations(ClassName.PALADIN),
      levels: [2],
    },
    {
      name: ClassFeatureName.SPELLCASTING,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 2nd level, you have learned to draw on divine magic through meditation and prayer to cast spells as a paladin does.",
            ],
          },
          {
            title: "Preparing and Casting Spells",
            content: [
              "The Paladin table shows how many spell slots you have to cast your paladin spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell’s level or higher. You regain all expended spell slots when you finish a long rest.",
              "You prepare the list of paladin spells that are available for you to cast, choosing from the paladin spell list. When you do so, choose a number of paladin spells equal to your Charisma modifier + your paladin level (minimum of one spell). The spells must be of a level for which you have spell slots.",
              "For example, if you are a 5th-level paladin, you have four 1st-level and two 2nd-level spell slots. With a Charisma of 16, your list of prepared spells can include six spells of 1st or 2nd level, in any combination. If you prepare the 1st-level spell cure wounds, you can cast it using a 1st-level or 2nd-level slot. Casting the spell doesn’t remove it from your list of prepared spells.",
              "You can change your list of prepared spells when you finish a long rest. Preparing a new list of paladin spells requires time spent in prayer and meditation: at least 1 minute per spell level for each spell on your list.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "Charisma is your spellcasting ability for your paladin spells, since their power derives from the strength of your convictions. You use your Charisma whenever a spell refers to your spellcasting ability. In addition, you use your Charisma modifier when setting the saving throw DC for a paladin spell you cast and when making an attack roll with one.",
              "<strong>Spell save DC</strong> = 8 + your proficiency bonus + your Charisma modifier",
              "<strong>Spell attack modifier</strong> = your proficiency bonus + your Charisma modifier",
            ],
          },
          {
            title: "Spellcasting Focus",
            content: [
              "You can use a holy symbol as a spellcasting focus for your paladin spells.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 2, vous avez appris à faire appel à la magie divine par la méditation et la prière pour lancer des sorts comme le fait un paladin.",
            ],
          },
          {
            title: "Préparer et lancer des sorts",
            content: [
              "Le tableau Paladin indique le nombre d'emplacements de sorts dont vous disposez pour lancer vos sorts de paladin de niveau 1 et supérieur. Pour lancer l'un de ces sorts, vous devez dépenser un emplacement du niveau du sort ou supérieur. Vous récupérez tous les emplacements de sorts dépensés lorsque vous avez terminé. un long repos.",
              "Vous préparez la liste des sorts de paladin que vous pouvez lancer, en choisissant dans la liste des sorts de paladin. Ce faisant, choisissez un nombre de sorts de paladin égal à votre modificateur de Charisme + votre niveau de paladin (minimum d'un sort). Les sorts doivent être d'un niveau pour lequel vous disposez d'emplacements de sorts.",
              "Par exemple, si vous êtes un paladin de niveau 5, vous disposez de quatre emplacements de sorts de niveau 1 et de deux emplacements de sorts de niveau 2. Avec un Charisme de 16, votre liste de sorts préparés peut inclure six sorts de niveau 1 ou 2, dans n'importe quel Si vous préparez le sort de soin de niveau 1, vous pouvez le lancer en utilisant un emplacement de niveau 1 ou 2. Lancer le sort ne le supprime pas de votre liste de sorts préparés.",
              "Vous pouvez modifier votre liste de sorts préparés lorsque vous terminez un long repos. Préparer une nouvelle liste de sorts de paladin nécessite du temps passé en prière et en méditation : au moins 1 minute par niveau de sort pour chaque sort de votre liste.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "Le Charisme est votre capacité de lancement de sorts pour vos sorts de paladin, puisque leur pouvoir dérive de la force de vos convictions. Vous utilisez votre Charisme chaque fois qu'un sort fait référence à votre capacité de lancement de sorts. De plus, vous utilisez votre modificateur de Charisme lors de la définition du DC du jet de sauvegarde pour un sort de paladin que vous lancez et lorsque vous effectuez un jet d'attaque avec un.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur de Charisme",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur de Charisme",
            ],
          },
          {
            title: "Concentration pour lancer des sorts",
            content: [
              "Vous pouvez utiliser un symbole sacré de musique comme focus de lancement de sorts pour vos sorts de paladin.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.DIVINE_SMITE,
      levels: [2, 11],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Divine Smite",
          nameFr: "Châtiment divin",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you hit with a melee weapon attack, you can expend one spell slot to deal 2d8 extra radiant damage to the target plus 1d8 for each spell level higher than 1st (max 5d8) and plus 1d8 against undead or fiends.",
          shortDescriptionFr:
            "Lorsque vous touchez avec une attaque au corps à corps avec une arme, vous pouvez dépenser un emplacement de sort pour infliger 2d8 dégâts radiants supplémentaires à la cible plus 1d8 pour chaque niveau de sort supérieur au 1er (max 5d8) et plus 1d8 contre les morts-vivants ou les démons.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, when you hit a creature with a melee weapon attack, you can expend one spell slot to deal radiant damage to the target, in addition to the weapon’s damage. The extra damage is 2d8 for a 1st-level spell slot, plus 1d8 for each spell level higher than 1st, to a maximum of 5d8. The damage increases by 1d8 if the target is an undead or a fiend, to a maximum of 6d8.",
              "By 11th level, you are so suffused with righteous might that all your melee weapon strikes carry divine power with them. Whenever you hit a creature with a melee weapon, the creature takes an extra 1d8 radiant damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, lorsque vous touchez une créature avec une attaque au corps à corps avec une arme, vous pouvez dépenser un emplacement de sort pour infliger des dégâts radiants à la cible, en plus des dégâts de l'arme. Les dégâts supplémentaires sont de 2d8 pour un emplacement de sort de niveau 1. , plus 1d8 pour chaque niveau de sort supérieur au 1er, jusqu'à un maximum de 5d8. Les dégâts augmentent de 1d8 si la cible est un mort-vivant ou un démon, jusqu'à un maximum de 6d8.",
              "Au niveau 11, vous êtes tellement imprégné d'une puissance vertueuse que toutes vos frappes avec des armes de mêlée transportent avec elles un pouvoir divin. Chaque fois que vous touchez une créature avec une arme de mêlée, la créature subit 1d8 dégâts radiants supplémentaires.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.DIVINE_HEALTH,
      levels: [3],
      diseaseImmunity: true,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 3rd level, the divine magic flowing through you makes you immune to disease.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, la magie divine qui vous traverse vous rend immunisé contre les maladies.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SUBCLASS,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you reach 3rd level, you swear the oath that binds you as a paladin forever. Up to this time you have been in a preparatory stage, committed to the path but not yet sworn to it.",
              "Your choice grants you features at 3rd level and again at 7th, 15th, and 20th level. Those features include oath spells and the Channel Divinity feature.",
            ],
          },
          {
            title: "Oath Spells",
            content: [
              "Each oath has a list of associated spells. You gain access to these spells at the levels specified in the oath description. Once you gain access to an oath spell, you always have it prepared. Oath spells don’t count against the number of spells you can prepare each day.",
              "If you gain an oath spell that doesn’t appear on the paladin spell list, the spell is nonetheless a paladin spell for you.",
            ],
          },
          {
            title: "Channel Divinity",
            content: [
              "Your oath allows you to channel divine energy to fuel magical effects. Each Channel Divinity option provided by your oath explains how to use it.",
              "When you use your Channel Divinity, you choose which option to use. You must then finish a short or long rest to use your Channel Divinity again.",
              "Some Channel Divinity effects require saving throws. When you use such an effect from this class, the DC equals your paladin spell save DC.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous atteignez le niveau 3, vous prêtez le serment qui vous lie pour toujours en tant que paladin. Jusqu'à présent, vous étiez dans une étape préparatoire, engagé dans la voie mais pas encore juré.",
              "Votre choix vous accorde des fonctionnalités au niveau 3, puis aux niveaux 7, 15 et 20. Ces fonctionnalités incluent des sorts de serment et la fonctionnalité Channel Divinity.",
            ],
          },
          {
            title: "Sorts de serment",
            content: [
              "Chaque serment a une liste de sorts associés. Vous avez accès à ces sorts aux niveaux spécifiés dans la description du serment. Une fois que vous avez accès à un sort de serment, vous l'avez toujours préparé. Les sorts de serment ne comptent pas dans le nombre de sorts. des sorts que vous pouvez préparer chaque jour.",
              "Si vous gagnez un sort de serment qui n'apparaît pas dans la liste des sorts de paladin, le sort est néanmoins un sort de paladin pour vous.",
            ],
          },
          {
            title: "Canalisation d'énergie divine",
            content: [
              "Votre serment vous permet de canaliser l'énergie divine pour alimenter des effets magiques. Chaque option de Canalisation d'énergie divine fournie par votre serment explique comment l'utiliser.",
              "Lorsque vous utilisez votre Channel Divinity, vous choisissez quelle option utiliser. Vous devez ensuite terminer un court ou long repos pour utiliser à nouveau votre Channel Divinity.",
              "Certains effets de Canalisation d'énergie divine nécessitent des jets de sauvegarde. Lorsque vous utilisez un tel effet de cette classe, le DC est égal à votre DC de sauvegarde des sorts de paladin.",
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
      name: ClassFeatureName.EXTRA_ATTACK,
      levels: [5],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 5th level, you can attack twice, instead of once, whenever you take the Attack action on your turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 5, vous pouvez attaquer deux fois, au lieu d'une, chaque fois que vous effectuez l'action Attaque pendant votre tour.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.AURA_OF_PROTECTION,
      levels: [6, 18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, whenever you or a friendly creature within 10 feet of you must make a saving throw, the creature gains a bonus to the saving throw equal to your Charisma modifier (with a minimum bonus of +1). You must be conscious to grant this bonus.",
              "At 18th level, the range of this aura increases to 30 feet.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, chaque fois que vous ou une créature amie à moins de 10 pieds de vous devez effectuer un jet de sauvegarde, la créature gagne un bonus au jet de sauvegarde égal à votre modificateur de Charisme (avec un bonus minimum de +1). Vous devez être conscient d'accorder ce bonus.",
              "Au niveau 18, la portée de cette aura augmente jusqu'à 30 pieds.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.AURA_OF_COURAGE,
      levels: [10, 18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 10th level, you and friendly creatures within 10 feet of you can’t be frightened while you are conscious.",
              "At 18th level, the range of this aura increases to 30 feet.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous et les créatures amies situées à moins de 10 pieds de vous ne pouvez plus être effrayés tant que vous êtes conscient.",
              "Au niveau 18, la portée de cette aura augmente jusqu'à 30 pieds.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.CLEANSING_TOUCH,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Cleansing Touch",
          nameFr: "Contact purifiant",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to end one spell on yourself or on one willing creature that you touch.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour mettre fin à un sort sur vous-même ou sur une créature volontaire que vous touchez.",
          isGranted: true,
        },
      ],
      uses: {
        amount: (character, equippedItems) =>
          getChargesFromModifier(character, Ability.CHARISMA, equippedItems),
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 14th level, you can use your action to end one spell on yourself or on one willing creature that you touch.",
              "You can use this feature a number of times equal to your Charisma modifier (a minimum of once). You regain expended uses when you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, vous pouvez utiliser votre action pour mettre fin à un sort sur vous-même ou sur une créature volontaire que vous touchez.",
              "Vous pouvez utiliser cette fonctionnalité un nombre de fois égal à votre modificateur de Charisme (au minimum une fois). Vous récupérez les utilisations dépensées lorsque vous terminez un long repos.",
            ],
          },
        ],
      },
    },
  ],
};
