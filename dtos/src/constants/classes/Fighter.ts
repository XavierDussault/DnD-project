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
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import {
  ACROBATICS,
  ANIMAL_HANDLING,
  ATHLETICS,
  HISTORY,
  INSIGHT,
  PERCEPTION,
  SURVIVAL,
} from "../skills";
import { FIGHTER_SUBCLASSES } from "../subClasses/Fighter/fighter-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getActionSurgeCharges,
  getFightingStyleInformations,
  getIndomitaleCharges,
} from "../utils/classes-utils";

export const FIGHTER_2014: CharacterClass = {
  type: ClassName.FIGHTER,
  descriptionEn:
    "A master of martial combat, skilled with a variety of weapons and armor",
  descriptionFr:
    "Un maître du combat martial, habile avec une variété d'armes et d'armures",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/4/636336417268495752.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 10,
  primaryAbility: { or: [Ability.STRENGTH, Ability.DEXTERITY] },
  proficiencies: {
    savingThrows: [Ability.STRENGTH, Ability.CONSTITUTION],
    armor: [
      ArmorType.LIGHT,
      ArmorType.MEDIUM,
      ArmorType.HEAVY,
      ArmorType.SHIELDS,
    ],
    weapons: [WeaponCategory.SIMPLE, WeaponCategory.MARTIAL],
    tools: [],
    skills: {
      types: [
        ACROBATICS,
        ANIMAL_HANDLING,
        ATHLETICS,
        HISTORY,
        INSIGHT,
        INSIGHT,
        PERCEPTION,
        SURVIVAL,
      ],
      maxOptions: 2,
    },
    languages: [],
  },
  multiclassRequirements: { or: [Ability.STRENGTH, Ability.DEXTERITY] },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  subclasses: FIGHTER_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            name: ArmorCategoryName.CHAIN_MAIL,
            quantity: 1,
            requireProficiency: false,
            en: "a chain mail",
            fr: "une cotte de mailles",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "a leather armor, a longbow, and 20 arrows",
            fr: "une armure de cuir, un arc long et 20 flèches",
            bundleItems: [
              { name: ArmorCategoryName.LEATHER, quantity: 1 },
              { name: WeaponGroupName.LONGBOW, quantity: 1 },
              { name: EquipmentName.ARROWS, quantity: 20 },
            ],
          },
        ],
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
            name: WeaponGroupName.HANDAXE,
            quantity: 2,
            requireProficiency: false,
            en: "two handaxes",
            fr: "deux hachettes",
          },
        ],
        [
          {
            name: EquipmentName.DUNGEONEERS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "a dungeoneer's pack",
            fr: "un paquetage d'exploration souterraine",
          },
          {
            name: EquipmentName.EXPLORERS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "an explorer's pack",
            fr: "un paquetage d'explorateur",
          },
        ],
      ],
    },
    gold: { diceAmount: 5, multiplied: true },
  },
  features: [
    {
      ...getFightingStyleInformations(ClassName.FIGHTER),
      levels: [1],
    },
    {
      name: ClassFeatureName.SECOND_WIND,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Second Wind",
          nameFr: "Second souffle",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You have a limited well of stamina that you can draw on to protect yourself from harm.",
          shortDescriptionFr:
            "Vous disposez d’une réserve d’endurance limitée sur laquelle vous pouvez puiser pour vous protéger du danger.",
          isGranted: true,
        },
      ],
      uses: {
        amount: 1,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "You have a limited well of stamina that you can draw on to protect yourself from harm. On your turn, you can use a bonus action to regain hit points equal to 1d10 + your fighter level. Once you use this feature, you must finish a short or long rest before you can use it again.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Vous disposez d’une réserve d’endurance limitée sur laquelle vous pouvez puiser pour vous protéger du danger. À votre tour, vous pouvez utiliser une action bonus pour récupérer des points de vie égaux à 1d10 + votre niveau de guerrier. Une fois que vous utilisez cette fonctionnalité, vous devez terminer un court ou long repos avant de pouvoir l'utiliser à nouveau.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.ACTION_SURGE,
      levels: [2, 17],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Action Surge",
          nameFr: "Sursaut d'activité",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "On your turn, you can take one additional action on top of your regular action and a possible bonus action.",
          shortDescriptionFr:
            "À votre tour, vous pouvez effectuer une action supplémentaire en plus de votre action habituelle et d’une éventuelle action bonus.",
          isGranted: true,
        },
      ],
      uses: {
        amount: getActionSurgeCharges,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can push yourself beyond your normal limits for a moment. On your turn, you can take one additional action on top of your regular action and a possible bonus action.",
              "Once you use this feature, you must finish a short or long rest before you can use it again. Starting at 17th level, you can use it twice before a rest, but only once on the same turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du 2e niveau, vous pouvez dépasser un instant vos limites habituelles. À votre tour, vous pouvez effectuer une action supplémentaire en plus de votre action habituelle et d’une éventuelle action bonus.",
              "Une fois que vous utilisez cette fonctionnalité, vous devez terminer un court ou long repos avant de pouvoir l'utiliser à nouveau. À partir du niveau 17, vous pouvez l'utiliser deux fois avant un repos, mais une seule fois au cours du même tour.",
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
              "At 3rd level, you choose an archetype that you strive to emulate in your combat styles and techniques. The archetype you choose grants you features at 3rd level and again at 7th, 10th, 15th, and 18th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous choisissez un archétype que vous vous efforcez d'imiter dans vos styles et techniques de combat. L'archétype que vous choisissez vous accorde des fonctionnalités au niveau 3 et à nouveau aux niveaux 7, 10, 15 et 18.",
            ],
          },
        ],
      },
    },
    {
      ...getAbilityScoresImprovementBaseOptions(),
      levels: [4, 6, 8, 12, 14, 16, 19],
    },
    {
      name: ClassFeatureName.EXTRA_ATTACK,
      levels: [5, 11, 20],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 5th level, you can attack twice, instead of once, whenever you take the Attack action on your turn.",
              "The number of attacks increases to three when you reach 11th level in this class and to four when you reach 20th level in this class.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 5, vous pouvez attaquer deux fois, au lieu d'une, chaque fois que vous effectuez l'action Attaque pendant votre tour.",
              "Le nombre d'attaques passe à trois lorsque vous atteignez le niveau 11 dans cette classe et à quatre lorsque vous atteignez le niveau 20 dans cette classe.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.INDOMITABLE,
      levels: [9, 13, 17],
      uses: {
        amount: getIndomitaleCharges,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 9th level, you can reroll a saving throw that you fail. If you do so, you must use the new roll, and you can’t use this feature again until you finish a long rest.",
              "You can use this feature twice between long rests starting at 13th level and three times between long rests starting at 17th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 9, vous pouvez relancer un jet de sauvegarde que vous échouez. Si vous le faites, vous devez utiliser le nouveau jet et vous ne pourrez plus utiliser cette fonctionnalité tant que vous n’aurez pas terminé un long repos.",
              "Vous pouvez utiliser cette fonctionnalité deux fois entre des longs repos à partir du niveau 13 et trois fois entre des longs repos à partir du niveau 17.",
            ],
          },
        ],
      },
    },
  ],
};
