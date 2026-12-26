import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { getChargesFromModifier } from "~dtos/constants/utils/classes-utils";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { DamageType } from "~dtos/enums/damage-type";
import { WeaponCategory } from "~dtos/enums/equipment/weapon-classification";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SpeedType } from "~dtos/enums/speed-type";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { getDivineStrikeFeature } from "./clericHelper";

export const TEMPEST_DOMAIN: SubClass = {
  name: SubClassName.TEMPEST_DOMAIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 1,
      action: "learn",
      spells: [SpellName.FOG_CLOUD, SpellName.THUNDERWAVE],
    },
    {
      level: 3,
      action: "learn",
      spells: [SpellName.GUST_OF_WIND, SpellName.SHATTER],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.CALL_LIGHTNING, SpellName.SLEET_STORM],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.CONTROL_WATER, SpellName.ICE_STORM],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.DESTRUCTIVE_WAVE, SpellName.INSECT_PLAGUE],
    },
  ],
  proficienciesUpgrades: {
    armor: [ArmorType.HEAVY],
    weapons: [WeaponCategory.MARTIAL],
  },
  features: [
    {
      name: SubClassFeatureName.BONUS_PROFICIENCIES,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this domain at 1st level, you gain proficiency with martial weapons heavy armor.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous choisissez ce domaine au niveau 1, vous gagnez la maîtrise des armes martiales et des armures lourdes.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.WRATH_OF_THE_STORM,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Wrath of the Storm",
          nameFr: "Fureur de l'ouragan",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When a creature within 5 feet of you hits you with an attack, you can use your reaction to force it to make a Dexterity saving throw.",
          shortDescriptionFr:
            "Lorsqu'une créature à moins de 5 pieds de vous vous touche avec une attaque, vous pouvez utiliser votre réaction pour lui imposer un jet de sauvegarde de Dextérité.",
          isGranted: true,
        },
      ],
      uses: {
        amount: (character, equippedItems) =>
          getChargesFromModifier(character, Ability.WISDOM, equippedItems),
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Also at 1st level, you can thunderously rebuke attackers. When a creature within 5 feet of you that you can see hits you with an attack, you can use your reaction to cause the creature to make a Dexterity saving throw. The creature takes 2d8 lightning or thunder damage (your choice) on a failed saving throw, and half as much damage on a successful one.",
              "You can use this feature a number of times equal to your Wisdom modifier (a minimum of once). You regain all expended uses when you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 1, vous pouvez également repousser les attaquants avec force. Lorsqu'une créature visible à 5 pieds ou moins de vous vous attaque, vous pouvez utiliser votre réaction pour lui faire effectuer un jet de sauvegarde de Dextérité. La créature subit 2d8 dégâts de foudre ou de tonnerre (au choix) en cas d'échec, et la moitié de ces dégâts en cas de réussite.",
              "Vous pouvez utiliser cette capacité un nombre de fois égal à votre modificateur de Sagesse (au moins une fois). Vous récupérez toutes les utilisations dépensées à la fin d'un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DESTRUCTIVE_WRATH,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Destructive Wrath",
          nameFr: "Canalisation d'énergie divine : Fureur destructrice",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "Starting at 2nd level, you can use your Channel Divinity to wield the power of the storm with unchecked ferocity. When you roll lightning or thunder damage, you can use your Channel Divinity to deal maximum damage, instead of rolling.",
          shortDescriptionFr:
            "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour exercer la puissance de la tempête avec une férocité incontrôlée. Lorsque vous obtenez des dégâts de foudre ou de tonnerre, vous pouvez utiliser votre Canalisation d'énergie divine pour infliger un maximum de dégâts, au lieu de lancer les dés.",
          isGranted: true,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can use your Channel Divinity to wield the power of the storm with unchecked ferocity.",
              "When you roll lightning or thunder damage, you can use your Channel Divinity to deal maximum damage, instead of rolling.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour exercer la puissance de la tempête avec une férocité incontrôlée.",
              "Lorsque vous obtenez des dégâts de foudre ou de tonnerre, vous pouvez utiliser votre Canalisation d'énergie divine pour infliger un maximum de dégâts, au lieu de lancer les dés.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.THUNDEROUS_STRIKE,
      levels: [6],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, when you deal lightning damage to a Large or smaller creature, you can also push it up to 10 feet away from you.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, lorsque vous infligez des dégâts de foudre à une créature de grande taille ou plus petite, vous pouvez également la repousser jusqu'à 10 pides de vous.",
            ],
          },
        ],
      },
    },
    getDivineStrikeFeature(
      DamageType.THUNDER,
      "thunder damage",
      "de foudre supplémentaires",
    ),
    {
      name: SubClassFeatureName.STORMBORN,
      levels: [17],
      mirrorWalkSpeed: SpeedType.FLYING,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 17th level, you have a flying speed equal to your current walking speed whenever you are not underground or indoors.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, vous avez une vitesse de vol égale à votre vitesse de marche actuelle lorsque vous n'êtes pas sous terre ou à l'intérieur.",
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
          "Gods whose portfolios include the Tempest domain – including Talos, Umberlee, Kord, Zeboim, the Devourer, Zeus, and Thor – govern storms, sea, and, sky. They include gods of lightning and thunder, gods of earthquakes, some fire gods, and certain gods of violence, physical strength, and courage. In some pantheons, a god of this domain rules over other deities and is known for swift justice delivered by thunderbolts. In the pantheons of seafaring people, gods of this domain are ocean deities and the patrons of sailors. Tempest gods send their clerics to inspire fear in the common folk, either to keep those folk on the path of righteousness or to encourage them to offer sacrifices of propitiation to ward off divine wrath.",
        ],
      },
      {
        title: "Tempest Domain Spells",
        content: [
          createDescriptionTable(
            ["Cleric Level", "Spells"],
            [
              ["1st", "Fog Cloud, Thunderwave"],
              ["3rd", "Gust of Wind, Shatter"],
              ["5th", "Call Lightning, Sleet Storm"],
              ["7th", "Control Water, Ice Storm"],
              ["9th", "Destructive Wave, Insect Plague"],
            ],
          ),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les dieux dont le domaine de la Tempête est la propriété – dont Talos, Umberlee, Kord, Zeboïm, le Dévoreur, Zeus et Thor – gouvernent les tempêtes, la mer et le ciel. Parmi eux, on trouve les dieux de la foudre et du tonnerre, les dieux des tremblements de terre, certains dieux du feu, ainsi que certains dieux de la violence, de la force physique et du courage. Dans certains panthéons, un dieu de ce domaine règne sur d'autres divinités et est réputé pour sa justice rapide, rendue par la foudre. Dans les panthéons des peuples marins, les dieux de ce domaine sont des divinités océaniques et les protecteurs des marins. Les dieux de la Tempête envoient leurs prêtres inspirer la peur au peuple, soit pour le maintenir sur le chemin de la justice, soit pour l'encourager à offrir des sacrifices propitiatoires afin de conjurer la colère divine.",
        ],
      },
      {
        title: "Sorts du Domaine de la Tempête",
        content: [
          createDescriptionTable(
            ["Niveau Clerc", "Sorts"],
            [
              ["1", "Nappe de brouillard, Vague tonnante"],
              ["3", "Bourrasque, Briser"],
              ["5", "Appel de la foudre, Tempête de neige"],
              ["7", "Contrôle de l'eau, Tempête de grêle"],
              ["9", "Vague destructrice, Fléau d'insectes"],
            ],
          ),
        ],
      },
    ],
  },
};
