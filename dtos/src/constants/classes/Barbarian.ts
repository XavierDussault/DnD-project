import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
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
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import {
  ANIMAL_HANDLING,
  ATHLETICS,
  INTIMIDATION,
  NATURE,
  PERCEPTION,
  SURVIVAL,
} from "../skills";
import { BARBARIAN_SUBCLASSES } from "../subClasses/Barbarian/barbarian-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getRageCharges,
} from "../utils/classes-utils";

export const BARBARIAN_2014: CharacterClass = {
  type: ClassName.BARBARIAN,
  descriptionEn: "A fierce warrior who can enter a battle rage",
  descriptionFr: "Un guerrier féroce qui peut entrer dans une rage de combat",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/0/636336416778392507.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 12,
  primaryAbility: Ability.STRENGTH,
  proficiencies: {
    savingThrows: [Ability.STRENGTH, Ability.CONSTITUTION],
    armor: [ArmorType.LIGHT, ArmorType.MEDIUM, ArmorType.SHIELDS],
    weapons: [WeaponCategory.SIMPLE, WeaponCategory.MARTIAL],
    tools: [],
    skills: {
      types: [
        ANIMAL_HANDLING,
        ATHLETICS,
        INTIMIDATION,
        NATURE,
        PERCEPTION,
        SURVIVAL,
      ],
      maxOptions: 2,
    },
    languages: [],
  },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  multiclassRequirements: Ability.STRENGTH,
  subclasses: BARBARIAN_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            name: WeaponGroupName.GREATAXE,
            quantity: 1,
            requireProficiency: false,
            en: "a greataxe",
            fr: "une hache à deux mains",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "any martial melee weapon",
            fr: "n'importe quelle arme de guerre de corps à corps",
            choices: {
              type: "weapons",
              isInfinite: false,
              section: "equipment",
              options: BASE_WEAPONS_2014.filter(
                (weapon) =>
                  weapon.weaponGroup.category === WeaponCategory.MARTIAL &&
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
            name: WeaponGroupName.HANDAXE,
            quantity: 2,
            requireProficiency: false,
            en: "two handaxes",
            fr: "deux hachettes",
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
            quantity: 1,
            requireProficiency: false,
            en: "an explorer's pack and four javelins",
            fr: "un paquetage d'explorateur et quatre javelots",
            bundleItems: [
              { name: EquipmentName.EXPLORERS_PACK, quantity: 1 },
              { name: WeaponGroupName.JAVELIN, quantity: 4 },
            ],
          },
        ],
      ],
    },
    gold: { diceAmount: 2, multiplied: true },
  },
  table: {
    columns: [
      {
        key: "rages",
        title: { fr: "Rages", en: "Rages" },
        values: [2, 2, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6],
      },
      {
        key: "rageDamage",
        title: { fr: "Dégâts de rage", en: "Rage Damage" },
        values: [
          "+2",
          "+2",
          "+2",
          "+2",
          "+3",
          "+3",
          "+3",
          "+3",
          "+4",
          "+4",
          "+4",
          "+4",
          "+4",
          "+4",
          "+4",
          "+4",
          "+4",
          "+4",
          "+4",
          "+4",
        ],
      },
    ],
  },
  features: [
    {
      name: ClassFeatureName.RAGE,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Rage",
          nameFr: "Rage",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "On your turn, you can enter a rage as a bonus action.",
          shortDescriptionFr:
            "Pendant votre tour, vous pouvez entrer dans une rage en tant qu’action bonus.",
          isGranted: true,
        },
      ],
      uses: {
        amount: getRageCharges,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "In battle, you fight with primal ferocity. On your turn, you can enter a rage as a bonus action.",
              "While raging, you gain the following benefits if you aren’t wearing heavy armor: ",
              createUnorderedListDescription([
                "You have advantage on Strength checks and Strength saving throws.",
                "When you make a melee weapon attack using Strength, you gain a bonus to the damage roll that increases as you gain levels as a barbarian, as shown in the Rage Damage column of the Barbarian table.",
                "You have resistance to bludgeoning, piercing, and slashing damage.",
              ]),
              "If you are able to cast spells, you can’t cast them or concentrate on them while raging.",
              "Your rage lasts for 1 minute. It ends early if you are knocked unconscious or if your turn ends and you haven’t attacked a hostile creature since your last turn or taken damage since then. You can also end your rage on your turn as a bonus action.",
              "Once you have raged the number of times shown for your barbarian level in the Rages column of the Barbarian table, you must finish a long rest before you can rage again.",
            ],
          },
        ],
      },

      descriptionFr: {
        paragraphs: [
          {
            content: [
              "En combat, vous vous battez avec une férocité primale. Pendant votre tour, vous pouvez entrer dans une rage en tant qu’action bonus",
              "En rage, vous gagnez les bénéfices suivants si vous ne portez pas d’armure lourde : ",
              createUnorderedListDescription([
                "Vous avez l’avantage sur les jets de Force et les jets de sauvegarde de Force.",
                "Lorsque vous réalisez une attaque avec une arme de mêlée en utilisant la Force, vous gagnez un bonus aux jets de dégâts qui augmente en fonction de votre niveau de barbare.",
                "Vous avez une résistance aux dégâts contondants, perforants et tranchants.",
              ]),
              "Si vous êtes capable de lancer des sorts, vous ne pouvez ni les lancer ni vous concentrer sur eux pendant votre rage.",
              "Votre rage dure 1 minute. Elle se termine prématurément si vous êtes inconscient ou si votre tour se termine sans avoir attaqué une créature hostile ou pris des dégâts. Vous pouvez aussi mettre fin à votre rage avec une action bonus.",
              "Après avoir utilisé toutes vos rages, vous devez terminer un long repos pour pouvoir rager à nouveau.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.UNARMORED_DEFENSE,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "While you are not wearing any armor, your Armor Class equals 10 + your Dexterity modifier + your Constitution modifier. You can use a shield and still gain this benefit.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Si vous ne portez pas d’armure, votre Classe d’Armure (AC) est égale à 10 + votre modificateur de Dextérité + votre modificateur de Constitution. Vous pouvez utiliser un bouclier tout en bénéficiant de cet avantage.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.RECKLESS_ATTACK,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can throw aside all concern for defense to attack with fierce desperation. When you make your first attack on your turn, you can decide to attack recklessly. Doing so gives you advantage on melee weapon attack rolls using Strength during this turn, but attack rolls against you have advantage until your next turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez négliger toute défense pour attaquer avec désespoir. Lorsque vous effectuez votre première attaque de votre tour, vous pouvez choisir d'attaquer de manière imprudente. Cela vous donne un avantage sur les jets d’attaque de mêlée utilisant la Force, mais les jets d’attaque contre vous ont également l’avantage jusqu’à votre prochain tour.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.DANGER_SENSE,
      levels: [2],
      savingThrowAdvantage: [
        {
          name: Ability.DEXTERITY,
          en: "on DEX saves against effects you can see",
          fr: " sur les saves de DEX contre les effets que vous pouvez voir",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 2nd level, you gain an uncanny sense of when things nearby aren’t as they should be, giving you an edge when you dodge away from danger. You have advantage on Dexterity saving throws against effects that you can see, such as traps and spells. To gain this benefit, you can’t be blinded, deafened, or incapacitated.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 2, vous développez une intuition incroyable qui vous permet de sentir quand quelque chose autour de vous n'est pas normal, vous donnant un avantage pour esquiver le danger. Vous avez l'avantage sur les jets de sauvegarde de Dextérité contre les effets que vous pouvez voir, comme les pièges et les sorts. Pour bénéficier de cet avantage, vous ne devez pas être aveuglé, assourdi ou incapacité.",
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
              "At 3rd level, you choose a path that shapes the nature of your rage.",
              "Your choice grants you features at 3rd level and again at 6th, 10th and 14th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous choisissez un chemin qui façonne la nature de votre rage.",
              "Votre choix vous octroie des capacités supplémentaires aux niveaux 3, 6, 10 et 14.",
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
              "Beginning at 5th level, you can attack twice, instead of once, whenever you take the Attack action on your turn",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 5, vous pouvez attaquer deux fois, au lieu d'une, à chaque fois que vous prenez l'action d'Attaque pendant votre tour.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.FAST_MOVEMENT,
      levels: [5],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 5th level, your speed increases by 10 feet while you aren’t wearing heavy armor.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 5, votre vitesse augmente de 10 pieds tant que vous ne portez pas d'armure lourde.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.FERAL_INSTINCT,
      levels: [7],
      initiativeAdvantage: true,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 7th level, your instincts are so honed that you have advantage on initiative rolls. Additionally, if you are surprised at the beginning of combat and aren’t incapacitated, you can act normally on your first turn, but only if you enter your rage before doing anything else on that turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 7, vos instincts sont si aiguisés que vous avez un avantage sur les jets d’initiative. De plus, si vous êtes surpris au début du combat et que vous n'êtes pas incapacités, vous pouvez agir normalement lors de votre premier tour, mais uniquement si vous entrez en rage avant de faire autre chose lors de ce tour.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.BRUTAL_CRITICAL,
      levels: [9, 13, 17],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 9th level, you can roll one additional weapon damage die when determining the extra damage for a critical hit with a melee attack. This increases to two additional dice at 13th level and three additional dice at 17th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 9, vous pouvez lancer un dé de dégâts supplémentaire lors de la détermination des dégâts supplémentaires d'un coup critique avec une attaque de mêlée. Cela passe à deux dés supplémentaires au niveau 13 et trois au niveau 17.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.RELENTLESS_RAGE,
      levels: [11],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 11th level, your rage can keep you fighting despite grievous wounds. If you drop to 0 hit points while you're raging and don’t die outright, you can make a DC 10 Constitution saving throw. If you succeed, you drop to 1 hit point instead. Each time you use this feature after the first, the DC increases by 5. When you finish a short or long rest, the DC resets to 10.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 11, votre rage peut vous maintenir en vie malgré des blessures graves. Si vous tombez à 0 points de vie en étant en rage et que vous ne mourez pas instantanément, vous pouvez faire un jet de sauvegarde de Constitution (DC 10). Si vous réussissez, vous tombez à 1 point de vie au lieu de 0. Chaque fois que vous utilisez cette capacité après la première, la DC augmente de 5. Lorsque vous terminez un court ou long repos, la DC revient à 10.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.PERSISTENT_RAGE,
      levels: [15],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 15th level, your rage is so fierce that it ends early only if you fall unconscious or if you choose to end it.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 15, votre rage est si intense qu'elle ne prend fin que si vous tombez inconscient ou si vous choisissez d’y mettre fin.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.INDOMITABLE_MIGHT,
      levels: [18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 18th level, if your total for a Strength check is less than your Strength score, you can use that score in place of the total.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 18, si le total de votre jet de Force est inférieur à votre score de Force, vous pouvez utiliser ce score à la place du total.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.PRIMAL_CHAMPION,
      levels: [20],
      abilityIncrease: [
        {
          abilities: [Ability.STRENGTH, Ability.CONSTITUTION],
          score: 4,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 20th level, you embody the power of the wilds. Your Strength and Constitution scores increase by 4. Your maximum for those scores is now 24.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous incarnez la puissance des terres sauvages. Vos scores de Force et de Constitution augmentent de 4. Le maximum de ces scores devient 24.",
            ],
          },
        ],
      },
    },
  ],
};
