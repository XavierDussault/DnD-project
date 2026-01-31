import { ClassName } from "~dtos/enums/class-name";
import { CharacterClass } from "./character-class";
import { Ability } from "~dtos/enums/ability";
import { Source } from "~dtos/enums/source";
import { ArmorType } from "~dtos/enums/armor-type";
import { WeaponCategory } from "~dtos/enums/equipment/weapon-classification";
import {
  ACROBATICS,
  ANIMAL_HANDLING,
  ATHLETICS,
  HISTORY,
  INSIGHT,
  PERCEPTION,
  SURVIVAL,
} from "../skills";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import {
  getAbilityScoresImprovementBaseOptions,
  getActionSurgeCharges,
  getFightingStyleInformations,
  getIndomitaleCharges,
} from "../utils/classes-utils";
import { FIGHTER_SUBCLASSES } from "../subClasses/Fighter/fighter-subclasses";
import { SlotRecharge } from "~dtos/enums/slot-recharge";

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
  features: [
    {
      ...getFightingStyleInformations(ClassName.FIGHTER),
      levels: [1],
    },
    {
      name: ClassFeatureName.SECOND_WIND,
      levels: [1],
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
