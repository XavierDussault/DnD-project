import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { getChargesFromModifier } from "~dtos/constants/utils/classes-utils";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { DamageType } from "~dtos/enums/damage-type";
import { WeaponCategory } from "~dtos/enums/equipment/weapon-classification";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { getDivineStrikeFeature } from "./clericHelper";

export const WAR_DOMAIN: SubClass = {
  name: SubClassName.WAR_DOMAIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  damageResistance: [
    {
      level: 17,
      types: [
        {
          type: DamageType.PIERCING,
          en: "from non-magical attacks",
          fr: "d'attaque non magiques",
        },
        {
          type: DamageType.BLUDGEONING,
          en: "from non-magical attacks",
          fr: "d'attaque non magiques",
        },
        {
          type: DamageType.SLASHING,
          en: "from non-magical attacks",
          fr: "d'attaque non magiques",
        },
      ],
    },
  ],
  spellsUpgrades: [
    {
      level: 1,
      action: "learn",
      spells: [SpellName.DIVINE_FAVOR, SpellName.SHIELD_OF_FAITH],
    },
    {
      level: 3,
      action: "learn",
      spells: [SpellName.MAGIC_WEAPON, SpellName.SPIRITUAL_WEAPON],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.CRUSADERS_MANTLE, SpellName.SPIRIT_GUARDIANS],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.FREEDOM_OF_MOVEMENT, SpellName.STONESKIN],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.FLAME_STRIKE, SpellName.HOLD_MONSTER],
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
      name: SubClassFeatureName.WAR_PRIEST,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "War Priest",
          nameFr: "Prêtre de guerre",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "When you use the Attack action, you can make one weapon attack as a bonus action.",
          shortDescriptionFr:
            "Lorsque vous utilisez l'action Attaquer, vous pouvez effectuer une attaque d'arme en tant qu'action bonus.",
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
              "From 1st level, your god delivers bolts of inspiration to you while you are engaged in battle. When you use the Attack action, you can make one weapon attack as a bonus action.",
              "You can use this feature a number of times equal to your Wisdom modifier (a minimum of once). You regain all expended uses when you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès le niveau 1, votre dieu vous envoie des éclairs d'inspiration pendant que vous êtes au combat. Lorsque vous utilisez l'action Attaquer, vous pouvez effectuer une attaque d'arme en tant qu'action bonus.",
              "Vous pouvez utiliser cette capacité un nombre de fois égal à votre modificateur de Sagesse (au moins une fois). Vous récupérez toutes les utilisations dépensées à la fin d'un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.GUIDED_STRIKE,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Guided Strike",
          nameFr: "Canalisation d'énergie divine : Frappe guidée",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "Starting at 2nd level, you can use your Channel Divinity to strike with supernatural accuracy. When you make an attack roll, you can use your Channel Divinity to gain a +10 bonus to the roll. You make this choice after you see the roll, but before the DM says whether the attack hits or misses.",
          shortDescriptionFr:
            "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour frapper avec une précision surnaturelle. Lors d'un jet d'attaque, vous pouvez utiliser votre Canalisation d'énergie divine pour obtenir un bonus de +10. Vous faites ce choix après avoir vu le jet, mais avant que le DM ne précise si l'attaque touche ou rate.",
          isGranted: true,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can use your Channel Divinity to strike with supernatural accuracy. When you make an attack roll, you can use your Channel Divinity to gain a +10 bonus to the roll. You make this choice after you see the roll, but before the DM says whether the attack hits or misses.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour frapper avec une précision surnaturelle. Lors d'un jet d'attaque, vous pouvez utiliser votre Canalisation d'énergie divine pour obtenir un bonus de +10. Vous faites ce choix après avoir vu le jet, mais avant que le DM ne précise si l'attaque touche ou rate.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.WAR_GODS_BLESSING,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "War God's Blessing",
          nameFr: "Bénédiction du dieu de la guerre",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When a creature within 30 feet of you makes an attack roll, you can use your reaction to grant that creature a +10 bonus to the roll, using your Channel Divinity.",
          shortDescriptionFr:
            "Lorsqu'une créature à moins de 30 pieds de vous effectue un jet d'attaque, vous pouvez utiliser votre réaction pour lui accorder un bonus de +10 à ce jet en utilisant votre Canalisation d'énergie divine.",
          isGranted: true,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, when a creature within 30 feet of you makes an attack roll, you can use your reaction to grant that creature a +10 bonus to the roll, using your Channel Divinity. You make this choice after you see the roll, but before the DM says whether the attack hits or misses.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, lorsqu'une créature à moins de 30 pieds de vous effectue un jet d'attaque, vous pouvez utiliser votre réaction pour lui accorder un bonus de +10 à ce jet grâce à votre Canalisation d'énergie divine. Vous faites ce choix après avoir vu le jet, mais avant que le DM ne précise si l'attaque touche ou rate.",
            ],
          },
        ],
      },
    },
    getDivineStrikeFeature(
      DamageType.NONE,
      "damage of the same type dealt by the weapon",
      "supplémentaires du même type que celui infligé par l'arme",
    ),
    {
      name: SubClassFeatureName.AVATAR_OF_BATTLE,
      levels: [17],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 17th level, you gain resistance to bludgeoning, piercing, and slashing damage from nonmagical attacks.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, vous gagnez une résistance aux dégâts contondants, perforants et tranchants des attaques non magiques.",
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
          "War has many manifestations. It can make heroes of ordinary people. It can be desperate and horrific, with acts of cruelty and cowardice eclipsing instances of excellence and courage. In either case, the gods of war watch over warriors and reward them for their great deeds. The clerics of such gods excel in battle, inspiring others to fight the good fight or offering acts of violence as prayers. Gods of war include champions of honor and chivalry (such as Torm, Heironeous, and Kiri-Jolith) as well as gods of destruction and pillage (such as Erythnul, the Fury, Gruumsh, and Ares) and gods of conquest and domination (such as Bane, Hextor, and Maglubiyet). Other war gods (such as Tempus, Nike, and Nuada) take a more neutral stance, promoting war in all its manifestations and supporting warriors in any circumstance.",
        ],
      },
      {
        title: "War Domain Spells",
        content: [
          createDescriptionTable(
            ["Cleric Level", "Spells"],
            [
              ["1st", "Divine Favor, Shield of Faith"],
              ["3rd", "Magic Weapon, Spiritual Weapon"],
              ["5th", "Crusader's Mantle, Spirit Guardians"],
              ["7th", "Freedom of Movement, Stoneskin"],
              ["9th", "Flame Strike, Hold Monster"],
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
          "La guerre revêt de multiples formes. Elle peut transformer des gens ordinaires en héros. Elle peut être désespérée et horrible, la cruauté et la lâcheté éclipsant l'excellence et le courage. Dans les deux cas, les dieux de la guerre veillent sur les guerriers et les récompensent pour leurs hauts faits. Les prêtres de ces dieux excellent au combat, inspirant leurs semblables à combattre pour la bonne cause ou offrant des actes de violence en guise de prières. Parmi les dieux de la guerre figurent les champions de l'honneur et de la chevalerie (comme Torm, Héronéus et Kiri-Jolith), ainsi que les dieux de la destruction et du pillage (comme Erythnul, la Furie, Gruumsh et Arès) et les dieux de la conquête et de la domination (comme Bane, Hextor et Maglubiyet). D'autres dieux de la guerre (comme Tempus, Nike et Nuada) adoptent une position plus neutre, prônant la guerre sous toutes ses formes et soutenant les guerriers en toutes circonstances.",
        ],
      },
      {
        title: "Sorts du Domaine de la Guerre",
        content: [
          createDescriptionTable(
            ["Niveau Clerc", "Sorts"],
            [
              ["1", "Faveur divine, Bouclier de la foi"],
              ["3", "Arme magique, Arme spirituelle"],
              ["5", "Aura du croisé, Esprits gardiens"],
              ["7", "Liberté de mouvement, Peau de pierre"],
              ["9", "Colonne de flamme, Immobiliser un monstre"],
            ],
          ),
        ],
      },
    ],
  },
};
