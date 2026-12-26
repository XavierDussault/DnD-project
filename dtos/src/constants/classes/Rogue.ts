import { THIEVES_TOOLS } from "~dtos/constants/equipment/tool";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { THIEVES_CANT } from "~dtos/enums/languages/languages";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import {
  ACROBATICS,
  ATHLETICS,
  DECEPTION,
  INSIGHT,
  INTIMIDATION,
  INVESTIGATION,
  PERCEPTION,
  PERFORMANCE,
  PERSUASION,
  SLEIGHT_OF_HAND,
  STEALTH,
} from "../skills";
import { ROGUE_SUBCLASSES } from "../subClasses/Rogue/rogue-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getClassLevel,
  getDamageDiceByTable,
  getExpertiseChoices,
} from "../utils/classes-utils";

export const ROGUE_2014: CharacterClass = {
  type: ClassName.ROGUE,
  descriptionEn:
    "A scoundrel who uses stealth and trickery to overcome obstacles and enemies",
  descriptionFr:
    "Un scélérat qui utilise la furtivité et la ruse pour surmonter les obstacles et les ennemis",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/8/636336417681318097.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 8,
  primaryAbility: Ability.DEXTERITY,
  proficiencies: {
    savingThrows: [Ability.DEXTERITY, Ability.INTELLIGENCE],
    armor: [ArmorType.LIGHT],
    weapons: [
      WeaponCategory.SIMPLE,
      WeaponGroupName.HAND_CROSSBOW,
      WeaponGroupName.LONGSWORD,
      WeaponGroupName.RAPIER,
      WeaponGroupName.SHORTSWORD,
    ],
    tools: [THIEVES_TOOLS],
    skills: {
      types: [
        ACROBATICS,
        ATHLETICS,
        DECEPTION,
        INSIGHT,
        INTIMIDATION,
        INVESTIGATION,
        PERCEPTION,
        PERFORMANCE,
        PERSUASION,
        SLEIGHT_OF_HAND,
        STEALTH,
      ],
      maxOptions: 4,
    },
    languages: [THIEVES_CANT],
  },
  proficienciesUpgrades: [
    {
      level: 15,
      upgrades: { savingThrows: [Ability.WISDOM] },
    },
  ],
  multiclassRequirements: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  subclasses: ROGUE_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            name: WeaponGroupName.RAPIER,
            quantity: 1,
            requireProficiency: false,
            en: "a rapier",
            fr: "un rapière",
          },
          {
            name: WeaponGroupName.SHORTSWORD,
            quantity: 1,
            requireProficiency: false,
            en: "a shortsword",
            fr: "une épée courte",
          },
        ],
        [
          {
            quantity: 1,
            requireProficiency: false,
            en: "a shortbow and a quiver of 20 arrows",
            fr: "un arc court et un carquois de 20 flèches",
            bundleItems: [
              { name: WeaponGroupName.SHORTBOW, quantity: 1 },
              { name: EquipmentName.ARROWS, quantity: 20 },
            ],
          },
          {
            name: WeaponGroupName.SHORTSWORD,
            quantity: 1,
            requireProficiency: false,
            en: "a shortsword",
            fr: "une épée courte",
          },
        ],
        [
          {
            name: EquipmentName.BURGLARS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "a burglar's pack",
            fr: "un paquetage de cambrioleur",
          },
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
        [
          {
            quantity: 1,
            requireProficiency: false,
            en: "a leather armor, two dagger, and thieves' tools",
            fr: "une armure de cuir, deux dagues, et des outils de voleur",
            bundleItems: [
              { name: ArmorCategoryName.LEATHER, quantity: 1 },
              { name: WeaponGroupName.DAGGER, quantity: 2 },
              { name: ToolName.THIEVES_TOOLS, quantity: 1 },
            ],
          },
        ],
      ],
    },
    gold: { diceAmount: 4, multiplied: true },
  },
  edition: 2014,
  table: {
    columns: [
      {
        key: "sneakAttack",
        title: { en: "Sneak Attack", fr: "Attaque sournoise" },
        values: [
          "1d6",
          "1d6",
          "2d6",
          "2d6",
          "3d6",
          "3d6",
          "4d6",
          "4d6",
          "5d6",
          "5d6",
          "6d6",
          "6d6",
          "7d6",
          "7d6",
          "8d6",
          "8d6",
          "9d6",
          "9d6",
          "10d6",
          "10d6",
        ],
      },
    ],
  },
  features: [
    {
      name: ClassFeatureName.EXPERTISE,
      levels: [1, 6],
      options: getExpertiseChoices(ClassName.ROGUE),
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 1st level, choose two of your skill proficiencies, or one of your skill proficiencies and your proficiency with thieves’ tools. Your proficiency bonus is doubled for any ability check you make that uses either of the chosen proficiencies.",
              "At 6th level, you can choose two more of your proficiencies (in skills or with thieves’ tools) to gain this benefit.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 1, choisissez deux de vos habiletés, ou une de vos habileté et votre maîtrise des outils de voleur. Votre bonus de maîtrise est doublé pour tout test d'attribut que vous effectuez qui utilise l'une ou l'autre des maîtrises choisies.",
              "Au niveau 6, vous pouvez choisir deux autres de vos maîtrises (en habileté ou en outils de voleur) pour bénéficier de cet avantage.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SNEAK_ATTACK,
      levels: [1],
      actionGrants: [
        {
          kind: "attack-modifier",
          nameEn: "Sneak Attack",
          nameFr: "Attaque sournoise",
          actionTime: TimeUnit.SPECIAL,
          bonusDamage: (character: Character) =>
            getDamageDiceByTable(
              getClassLevel(character, ClassName.ROGUE),
              "sneakAttack",
              DamageType.NONE,
              ROGUE_2014.table,
            ),
          appliesToAttackKind: "any",
          oncePerTurn: true,
          shortDescriptionEn: (character) => {
            const level = getClassLevel(character, ClassName.ROGUE);
            const { value: diceValue } = getDamageDiceByTable(
              level,
              "sneakAttack",
              DamageType.NONE,
              ROGUE_2014.table,
            );

            return `Once per turn, you can deal an extra <strong>${diceValue.amount}d${diceValue.dieValue}</strong> damage to one creature you hit with an attack if you have advantage on the attack roll. The attack must use a finesse or a ranged weapon.`;
          },
          shortDescriptionFr: (character) => {
            const level = getClassLevel(character, ClassName.ROGUE);
            const { value: diceValue } = getDamageDiceByTable(
              level,
              "sneakAttack",
              DamageType.NONE,
              ROGUE_2014.table,
            );
            return `Une fois par tour, vous pouvez infliger <strong>${diceValue.amount}d${diceValue.dieValue}</strong> dégâts supplémentaires à une créature que vous touchez avec une attaque si vous avez l'avantage au jet d'attaque. L'attaque doit utiliser une arme de finesse ou une arme à distance.`;
          },
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 1st level, you know how to strike subtly and exploit a foe’s distraction. Once per turn, you can deal an extra 1d6 damage to one creature you hit with an attack if you have advantage on the attack roll. The attack must use a finesse or a ranged weapon.",
              "You don’t need advantage on the attack roll if another enemy of the target is within 5 feet of it, that enemy isn’t incapacitated, and you don’t have disadvantage on the attack roll.",
              "The amount of the extra damage increases as you gain levels in this class, as shown in the Sneak Attack column of the Rogue table.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 1, vous savez comment frapper subtilement et exploiter la distraction d'un ennemi. Une fois par tour, vous pouvez infliger 1d6 dégâts supplémentaires à une créature que vous touchez avec une attaque si vous avez l'avantage au jet d'attaque. L'attaque doit utiliser une finesse ou une arme à distance.",
              "Vous n'avez pas besoin d'un avantage au jet d'attaque si un autre ennemi de la cible se trouve à moins de 5 pieds de celle-ci, cet ennemi n'est pas incapable d'agir et vous n'avez pas de désavantage au jet d'attaque.",
              "Le montant des dégâts supplémentaires augmente à mesure que vous gagnez des niveaux dans cette classe, comme indiqué dans la colonne Attaque sournoise du tableau des Voleurs.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.THIEVES_CANT,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "During your rogue training you learned thieves’ cant, a secret mix of dialect, jargon, and code that allows you to hide messages in seemingly normal conversation. Only another creature that knows thieves’ cant understands such messages. It takes four times longer to convey such a message than it does to speak the same idea plainly.",
              "In addition, you understand a set of secret signs and symbols used to convey short, simple messages, such as whether an area is dangerous or the territory of a thieves’ guild, whether loot is nearby, or whether the people in an area are easy marks or will provide a safe house for thieves on the run.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au cours de votre formation de voleur, vous avez appris le langage des voleurs, un mélange secret de dialecte, de jargon et de code qui vous permet de cacher des messages dans une conversation apparemment normale. Seule une autre créature qui connaît le langage des voleurs comprend de tels messages. Cela prend quatre fois plus de temps pour transmettre un tel message que d'exprimer clairement la même idée.",
              "De plus, vous comprenez un ensemble de signes et de symboles secrets utilisés pour transmettre des messages courts et simples, par exemple si une zone est dangereuse ou si le territoire d'une guilde de voleurs, si un butin se trouve à proximité ou si les habitants d'une zone sont des marques faciles ou fourniront un refuge aux voleurs en fuite.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.CUNNING_ACTION,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Cunning Action",
          nameFr: "Ruse",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You can use the Dash, Disengage, or Hide action as a bonus action on your turn.",
          shortDescriptionFr:
            "Vous pouvez utiliser l'action Foncer, Se désengager ou Se cacher comme action bonus pendant votre tour.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, your quick thinking and agility allow you to move and act quickly. You can take a bonus action on each of your turns in combat. This action can be used only to take the Dash, Disengage, or Hide action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au cours de votre formation de voleur, vous avez appris le langage des voleurs, un mélange secret de dialecte, de jargon et de code qui vous permet de cacher des messages dans une conversation apparemment normale. Seule une autre créature qui connaît le langage des voleurs comprend de tels messages. Cela prend quatre fois plus de temps pour transmettre un tel message que d'exprimer clairement la même idée.",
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
              "At 3rd level, you choose an archetype that you emulate in the exercise of your rogue abilities.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous choisissez un archétype que vous imitez dans l'exercice de vos capacités de roublard.",
            ],
          },
        ],
      },
    },
    {
      ...getAbilityScoresImprovementBaseOptions(),
      levels: [4, 8, 10, 12, 16, 19],
    },
    {
      name: ClassFeatureName.UNCANNY_DODGE,
      levels: [5],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Uncanny Dodge",
          nameFr: "Esquive instinctive",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "You can use your reaction to halve the damage of an attack that hits you.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre réaction pour réduire de moitié les dégâts d'une attaque qui vous touche.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 5th level, when an attacker that you can see hits you with an attack, you can use your reaction to halve the attack’s damage against you.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 5, lorsqu'un attaquant que vous pouvez voir vous frappe avec une attaque, vous pouvez utiliser votre réaction pour réduire de moitié les dégâts de l'attaque contre vous.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.EVASION,
      levels: [7],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 7th level, you can nimbly dodge out of the way of certain area effects, such as a red dragon’s fiery breath or an ice storm spell. When you are subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you instead take no damage if you succeed on the saving throw, and only half damage if you fail.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 7, vous pouvez esquiver avec agilité certains effets de zone, comme le souffle enflammé d'un dragon rouge ou un sort de tempête de verglas. Lorsque vous êtes soumis à un effet qui vous permet d'effectuer un jet de sauvegarde de Dextérité pour encaisser seulement la moitié des dégâts, vous ne subissez aucun dégât si vous réussissez votre jet de sauvegarde, et seulement la moitié des dégâts si vous échouez.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.RELIABLE_TALENT,
      levels: [11],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 11th level, you have refined your chosen skills until they approach perfection. Whenever you make an ability check that lets you add your proficiency bonus, you can treat a d20 roll of 9 or lower as a 10.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 11, vous avez affiné les habiletés que vous avez choisies jusqu'à ce qu'elles s'approchent de la perfection. Chaque fois que vous effectuez un test d'attribut qui vous permet d'ajouter votre bonus de maîtrise, vous pouvez traiter un jet de d20 de 9 ou moins comme un 10.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.BLINDSENSE,
      levels: [14],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, if you are able to hear, you are aware of the location of any hidden or invisible creature within 10 feet of you.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, si vous êtes capable d'entendre, vous connaissez l'emplacement de toute créature cachée ou invisible dans un rayon de 10 pieds autour de vous.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SLIPPERY_MIND,
      levels: [15],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 15th level, you have acquired greater mental strength. You gain proficiency in Wisdom saving throws.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 15, vous avez acquis une plus grande force mentale. Vous maîtrisez les jets de sauvegarde de Sagesse.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.ELUSIVE,
      levels: [18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 18th level, you are so evasive that attackers rarely gain the upper hand against you. No attack roll has advantage against you while you aren’t incapacitated.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 18, vous êtes si évasif que les attaquants prennent rarement le dessus sur vous. Aucun jet d'attaque n'a d'avantage contre vous tant que vous n'êtes pas incapable d'agir.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.STROKE_OF_LUCK,
      levels: [20],
      uses: {
        amount: 1,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 20th level, you have an uncanny knack for succeeding when you need to. If your attack misses a target within range, you can turn the miss into a hit. Alternatively, if you fail an ability check, you can treat the d20 roll as a 20.",
              "Once you use this feature, you can’t use it again until you finish a short or long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous avez un don étrange pour réussir quand vous en avez besoin. Si votre attaque manque une cible à portée, vous pouvez transformer cet échec en coup sûr. Alternativement, si vous échouez à un test d'attribut, vous pouvez traiter le jet de d20. comme un 20.",
              "Une fois que vous avez utilisé cette aptitude, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un court ou long repos.",
            ],
          },
        ],
      },
    },
  ],
};
