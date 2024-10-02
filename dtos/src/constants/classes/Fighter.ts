import { ClassName } from "~dtos/enums/class-name";
import { CharacterClass } from "./character-class";
import { Ability } from "~dtos/enums/ability";
import { Source } from "~dtos/enums/source";
import { ArmorType } from "~dtos/enums/armor-type";
import { WeaponCategory } from "~dtos/enums/weapons/weapon-classification";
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
    saves: [Ability.STRENGTH, Ability.CONSTITUTION],
    armor: [
      ArmorType.LIGHT,
      ArmorType.MEDIUM,
      ArmorType.HEAVY,
      ArmorType.SHIELDS,
    ],
    weapons: [WeaponCategory.SIMPLE, WeaponCategory.MARTIAL],
    tools: [],
    skillsOptions: {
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
  },
  multiclassRequirements: { or: [Ability.STRENGTH, Ability.DEXTERITY] },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: ClassFeatureName.FIGHTING_STYLE,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "You adopt a particular style of fighting as your specialty. Choose one of the following options. You can’t take a Fighting Style option more than once, even if you later get to choose again.",
            ],
          },
          {
            title: "Archery",
            content: [
              "You gain a +2 bonus to attack rolls you make with ranged weapons.",
            ],
          },
          {
            title: "Defense",
            content: [
              "While you are wearing armor, you gain a +1 bonus to AC.",
            ],
          },
          {
            title: "Dueling",
            content: [
              "When you are wielding a melee weapon in one hand and no other weapons, you gain a +2 bonus to damage rolls with that weapon.",
            ],
          },
          {
            title: "Great Weapon Fighting",
            content: [
              "When you roll a 1 or 2 on a damage die for an attack you make with a melee weapon that you are wielding with two hands, you can reroll the die and must use the new roll, even if the new roll is a 1 or a 2. The weapon must have the two-handed or versatile property for you to gain this benefit.",
            ],
          },
          {
            title: "Protection",
            content: [
              "When a creature you can see attacks a target other than you that is within 5 feet of you, you can use your reaction to impose disadvantage on the attack roll. You must be wielding a shield.",
            ],
          },
          {
            title: "Two-Weapon Fighting",
            content: [
              "When you engage in two-weapon fighting, you can add your ability modifier to the damage of the second attack.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Vous adoptez un style de combat particulier comme spécialité. Choisissez l'une des options suivantes. Vous ne pouvez pas choisir une option de style de combat plus d’une fois, même si vous devez ensuite choisir à nouveau.",
            ],
          },
          {
            title: "Tir à l'arc",
            content: [
              "Vous bénéficiez d'un bonus de +2 aux jets d'attaque que vous effectuez avec des armes à distance.",
            ],
          },
          {
            title: "Défense",
            content: [
              "Tant que vous portez une armure, vous gagnez un bonus de +1 sur votre AC.",
            ],
          },
          {
            title: "Duel",
            content: [
              "Lorsque vous maniez une arme de mêlée dans une main et aucune autre arme, vous gagnez un bonus de +2 aux jets de dégâts avec cette arme.",
            ],
          },
          {
            title: "Combat à grande armes",
            content: [
              "Lorsque vous obtenez un 1 ou un 2 sur un dé de dégât pour une attaque que vous effectuez avec une arme de mêlée que vous maniez à deux mains, vous pouvez relancer le dé et devez utiliser le nouveau jet, même si le nouveau jet est un 1 ou un 2. L'arme doit avoir la propriété à deux mains ou polyvalente pour que vous puissiez bénéficier de cet avantage.",
            ],
          },
          {
            title: "Protection",
            content: [
              "Lorsqu'une créature que vous pouvez voir attaque une cible autre que vous qui se trouve à moins de 5 pieds de vous, vous pouvez utiliser votre réaction pour imposer un désavantage au jet d'attaque. Vous devez porter un bouclier.",
            ],
          },
          {
            title: "Combat à deux armes",
            content: [
              "Lorsque vous engagez un combat à deux armes, vous pouvez ajouter votre modificateur de capacité aux dégâts de la deuxième attaque.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SECOND_WIND,
      levels: [1],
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
              "Vous disposez d’une réserve d’endurance limitée sur laquelle vous pouvez puiser pour vous protéger du danger. A votre tour, vous pouvez utiliser une action bonus pour récupérer des points de vie égaux à 1d10 + votre niveau de combattant. Une fois que vous utilisez cette fonctionnalité, vous devez terminer un repos court ou long avant de pouvoir l'utiliser à nouveau.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.ACTION_SURGE,
      levels: [2, 17],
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
              "Une fois que vous utilisez cette fonctionnalité, vous devez terminer un repos court ou long avant de pouvoir l'utiliser à nouveau. À partir du niveau 17, vous pouvez l'utiliser deux fois avant un repos, mais une seule fois au cours du même tour.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SUBCLASS,
      levels: [3, 7, 10, 15, 18],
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
      name: ClassFeatureName.ABILITY_SCORE_IMPROVEMENT,
      levels: [4, 8, 12, 16, 19],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Increase one ability score of your choice by 2, or increase two ability scores of your choice by 1. This feat can’t increase an ability score above 20.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Augmente un score d'aptitude de votre choix de 2 points, ou augmente deux scores d'aptitudes de 1 point chacun. Cette habilité ne peux augmenter un aptitude au-dessus de 20.",
            ],
          },
        ],
      },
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
