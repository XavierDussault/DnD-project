import Equipment, { Armor } from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { BuffName } from "~dtos/enums/buff-name";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import EquipmentBuff from "~dtos/types/equipment-buff";
import {
  meetsClassAtunementCondition,
  rechargeChargesBasedOnDiceRoll,
} from "~dtos/utils/equipmentBuilderUtils";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

const damageTypes: {
  key: DamageType;
  values: { en: string; fr: string; frPlural: string };
}[] = [
  {
    key: DamageType.ACID,
    values: { en: DamageType.ACID, fr: "Acide", frPlural: "d'acide" },
  },
  {
    key: DamageType.BLUDGEONING,
    values: {
      en: DamageType.BLUDGEONING,
      fr: "Contondant",
      frPlural: "contondants",
    },
  },
  {
    key: DamageType.COLD,
    values: { en: DamageType.COLD, fr: "Froid", frPlural: "de froid" },
  },
  {
    key: DamageType.FIRE,
    values: { en: DamageType.FIRE, fr: "Feu", frPlural: "de feu" },
  },
  {
    key: DamageType.FORCE,
    values: { en: DamageType.FORCE, fr: "Force", frPlural: "de force" },
  },
  {
    key: DamageType.LIGHTNING,
    values: { en: DamageType.LIGHTNING, fr: "Foudre", frPlural: "de foudre" },
  },
  {
    key: DamageType.NECROTIC,
    values: {
      en: DamageType.NECROTIC,
      fr: "Nécrotique",
      frPlural: "nécrotiques",
    },
  },
  {
    key: DamageType.PIERCING,
    values: { en: DamageType.PIERCING, fr: "Perçant", frPlural: "perçants" },
  },
  {
    key: DamageType.POISON,
    values: { en: DamageType.POISON, fr: "Poison", frPlural: "de poison" },
  },
  {
    key: DamageType.PSYCHIC,
    values: { en: DamageType.PSYCHIC, fr: "Psychique", frPlural: "psychiques" },
  },
  {
    key: DamageType.RADIANT,
    values: { en: DamageType.RADIANT, fr: "Radiant", frPlural: "radiants" },
  },
  {
    key: DamageType.SLASHING,
    values: {
      en: DamageType.SLASHING,
      fr: "Tranchant",
      frPlural: "tranchants",
    },
  },
  {
    key: DamageType.THUNDER,
    values: { en: DamageType.THUNDER, fr: "Tonnerre", frPlural: "de tonnerre" },
  },
];

const physicalDamageTypes = damageTypes.filter((dt) =>
  [DamageType.BLUDGEONING, DamageType.PIERCING, DamageType.SLASHING].includes(
    dt.key,
  ),
);

export const BONUS_BUFFS: EquipmentBuff[] = [
  { name: BuffName.PLUS_1, bonus: 1, rarity: Rarity.UNCOMMON },
  { name: BuffName.PLUS_2, bonus: 2, rarity: Rarity.RARE },
  { name: BuffName.PLUS_3, bonus: 3, rarity: Rarity.VERY_RARE },
].map((bonus): EquipmentBuff => {
  const rarityFn = (equipment?: Equipment): Rarity => {
    if (
      equipment?.equipmentType === EquipmentType.ARMOR &&
      (equipment as Armor).armorCategory.name === ArmorCategoryName.SHIELD
    ) {
      const rarities = Object.values(Rarity) as Rarity[];
      const index = rarities.indexOf(bonus.rarity);
      const next =
        index >= 0 && index + 1 < rarities.length
          ? rarities[index + 1]
          : undefined;
      return next ?? bonus.rarity;
    }
    return bonus.rarity;
  };

  return {
    name: bonus.name,
    rarity: rarityFn,
    requireAttunement: { needsAttunement: false },
    en: (equipment: string) => `${equipment}, ${bonus.name}`,
    fr: (equipment: string) => `${equipment}, ${bonus.name}`,
    buff: {
      attackBonus: (equipment?: Equipment) =>
        equipment?.equipmentType === EquipmentType.AMMUNITION ||
        equipment?.equipmentType === EquipmentType.WEAPON
          ? bonus.bonus
          : 0,
      damageBonus: (equipment?: Equipment) =>
        equipment?.equipmentType === EquipmentType.AMMUNITION ||
        equipment?.equipmentType === EquipmentType.WEAPON
          ? bonus.bonus
          : 0,
      armorClassBonus: (equipment?: Equipment) =>
        equipment?.equipmentType === EquipmentType.ARMOR ? bonus.bonus : 0,
      descriptionEn: (equipment?: Equipment) => {
        let descriptionContent: string[] = [];
        if (
          equipment?.equipmentType === EquipmentType.ARMOR &&
          (equipment as Armor).armorCategory.name === ArmorCategoryName.SHIELD
        ) {
          descriptionContent = [
            "While holding this Shield, you have a bonus to Armor Class determined by the Shield’s rarity, in addition to the Shield’s normal bonus to AC.",
          ];
        } else if (equipment?.equipmentType === EquipmentType.ARMOR) {
          descriptionContent = [
            `You have a +${bonus.bonus} bonus to AC while wearing this armor.`,
          ];
        } else if (equipment?.equipmentType === EquipmentType.AMMUNITION) {
          descriptionContent = [
            `You have a +${bonus.bonus} bonus to attack and damage rolls made with this piece of magic ammunition. Once it hits a target, the ammunition is no longer magical.`,
          ];
        } else if (equipment?.equipmentType === EquipmentType.WEAPON) {
          descriptionContent = [
            `You have a +${bonus.bonus} bonus to attack and damage rolls made with this magic weapon.`,
          ];
        }
        return {
          paragraphs: [
            {
              content: descriptionContent,
            },
          ],
        } satisfies ExplanationSectionText;
      },
      descriptionFr: (equipment?: Equipment) => {
        let descriptionContent: string[] = [];
        if (
          equipment?.equipmentType === EquipmentType.ARMOR &&
          (equipment as Armor).armorCategory.name === ArmorCategoryName.SHIELD
        ) {
          descriptionContent = [
            "Lorsque vous tenez ce bouclier, vous bénéficiez d'un bonus à la classe d'armure déterminé par la rareté du bouclier, en plus du bonus normal du bouclier à la CA.",
          ];
        } else if (equipment?.equipmentType === EquipmentType.ARMOR) {
          descriptionContent = [
            `Vous bénéficiez d'un bonus de +${bonus.bonus} à la CA lorsque vous portez cette armure.`,
          ];
        } else if (equipment?.equipmentType === EquipmentType.AMMUNITION) {
          descriptionContent = [
            `Vous bénéficiez d'un bonus de +${bonus.bonus} aux jets d'attaque et de dégâts effectués avec cette munition magique. Une fois qu'elle touche une cible, la munition n'est plus magique.`,
          ];
        } else if (equipment?.equipmentType === EquipmentType.WEAPON) {
          descriptionContent = [
            `Vous bénéficiez d'un bonus de +${bonus.bonus} aux jets d'attaque et de dégâts effectués avec cette arme magique.`,
          ];
        }
        return {
          paragraphs: [
            {
              content: descriptionContent,
            },
          ],
        } satisfies ExplanationSectionText;
      },
    },
  };
});

export const ADAMANTINE_BUFF: EquipmentBuff = {
  name: BuffName.ADAMANTINE,
  rarity: Rarity.UNCOMMON,
  requireAttunement: { needsAttunement: false },
  en: (equipment: string) => `Adamantine ${equipment}`,
  fr: (equipment: string) => `${equipment} d'adamantium`,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "This suit of armor is reinforced with adamantine, one of the hardest substances in existence. While you’re wearing it, any Critical Hit against you becomes a normal hit.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Cette armure est renforcée d'adamantium, l'une des substances les plus dures qui soient. Lorsque vous la portez, tout coup critique que vous subissez devient un coup normal.",
          ],
        },
      ],
    },
  },
};

export const DRAGON_BUFFS: EquipmentBuff[] = [
  {
    colorEn: "Black",
    colorFr: "Noir",
    damageType: DamageType.ACID,
    damageTypeEn: "Acid",
    damageTypeFr: "d'acide",
  },
  {
    colorEn: "Blue",
    colorFr: "Bleu",
    damageType: DamageType.LIGHTNING,
    damageTypeEn: "Lightning",
    damageTypeFr: "de foudre",
  },
  {
    colorEn: "Brass",
    colorFr: "Laiton",
    damageType: DamageType.FIRE,
    damageTypeEn: "Fire",
    damageTypeFr: "de feu",
  },
  {
    colorEn: "Bronze",
    colorFr: "Bronze",
    damageType: DamageType.LIGHTNING,
    damageTypeEn: "Lightning",
    damageTypeFr: "de foudre",
  },
  {
    colorEn: "Copper",
    colorFr: "Cuivre",
    damageType: DamageType.ACID,
    damageTypeEn: "Acid",
    damageTypeFr: "d'acide",
  },
  {
    colorEn: "Gold",
    colorFr: "Or",
    damageType: DamageType.FIRE,
    damageTypeEn: "Fire",
    damageTypeFr: "de feu",
  },
  {
    colorEn: "Green",
    colorFr: "Vert",
    damageType: DamageType.POISON,
    damageTypeEn: "Poison",
    damageTypeFr: "de poison",
  },
  {
    colorEn: "Red",
    colorFr: "Rouge",
    damageType: DamageType.FIRE,
    damageTypeEn: "Fire",
    damageTypeFr: "de feu",
  },
  {
    colorEn: "Silver",
    colorFr: "Argent",
    damageType: DamageType.COLD,
    damageTypeEn: "Cold",
    damageTypeFr: "de froid",
  },
  {
    colorEn: "White",
    colorFr: "Blanc",
    damageType: DamageType.COLD,
    damageTypeEn: "Cold",
    damageTypeFr: "de froid",
  },
].map((dragonType) => ({
  name: BuffName.DRAGON_SCALE_MAIL,
  rarity: Rarity.UNCOMMON,
  requireAttunement: { needsAttunement: false },
  en: () => `Dragon Scale Mail (${dragonType.colorEn})`,
  fr: () => `Armure d'écailles de dragon (${dragonType.colorFr})`,
  buff: {
    armorClassBonus: 1,
    damageTypeResistance: [dragonType.damageType],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Dragon scale mail is made of the scales of one kind of dragon. Sometimes dragons collect their cast-off scales and gift them to humanoids. Other times, hunters carefully skin and preserve the hide of a dead dragon. In either case, dragon scale mail is highly valued.",
            `While wearing this armor, you gain a +1 bonus to AC, you have advantage on saving throws against the Frightful Presence and breath weapons of dragons, and you have resistance to ${dragonType.damageTypeEn} damage`,
            "Additionally, you can focus your senses as an action to magically discern the distance and direction to the closest dragon of the type of armor within 30 miles of you. This special action can't be used again until the next dawn.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "L'armure d'écailles de dragon est fabriquée à partir des écailles d'un type de dragon. Parfois, les dragons recueillent leurs écailles tombées et les offrent aux humanoïdes. D'autres fois, des chasseurs dépècent soigneusement et conservent la peau d'un dragon mort. Dans les deux cas, l'armure d'écailles de dragon est très prisée.",
            `Lorsque vous portez cette armure, vous bénéficiez d'un bonus de +1 à la CA, vous avez l'avantage aux jets de sauvegarde contre la Présence terrifiante et les armes de souffle des dragons, et vous avez une résistance aux dégâts ${dragonType.damageTypeFr}.`,
            "De plus, vous pouvez concentrer vos sens en tant qu'action pour discerner magiquement la distance et la direction du dragon le plus proche du type de l'armure dans un rayon de 30 miles autour de vous. Cette action spéciale ne peut pas être utilisée à nouveau avant l'aube suivante.",
          ],
        },
      ],
    },
  },
}));

export const MARINERS_ARMOR_BUFF: EquipmentBuff = {
  rarity: Rarity.UNCOMMON,
  requireAttunement: { needsAttunement: false },
  en: (equipment: string) => `Mariner's Armor, ${equipment}`,
  fr: (equipment: string) => `Armure de matelot, ${equipment}`,
  name: BuffName.MARINERS_ARMOR,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "While wearing this armor, you have a swimming speed equal to your walking speed. In addition, whenever you start your turn underwater with 0 hit points, the armor causes you to rise 60 feet toward the surface. The armor is decorated with fish and shell motifs.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsque vous portez cette armure, vous avez une vitesse de nage égale à votre vitesse de marche. De plus, chaque fois que vous commencez votre tour sous l'eau avec 0 points de vie, l'armure vous fait remonter de 60 pieds vers la surface. L'armure est décorée de motifs de poissons et de coquillages.",
          ],
        },
      ],
    },
  },
};

export const RESISTANCE_BUFFS = damageTypes.map((damageType) => ({
  name: BuffName.RESISTANCE,
  rarity: Rarity.RARE,
  requireAttunement: { needsAttunement: false },
  en: (equipment: string) =>
    `${equipment} of resistance, ${damageType.values.en}`,
  fr: (equipment: string) =>
    `${equipment} de résistance, ${damageType.values.fr}`,
  buff: {
    damageTypeResistance: [damageType.key],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            `You have resistance to ${damageType.values.en} damage while you wear this armor.`,
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            `Vous bénéficiez d'une résistance aux dégâts de ${damageType.values.frPlural} lorsque vous portez cette armure.`,
          ],
        },
      ],
    },
  },
}));

export const VULNERABILITY_BUFFS = physicalDamageTypes.map((damageType) => {
  const vulnerabilities = physicalDamageTypes.filter((dt) => dt !== damageType);

  return {
    name: BuffName.VULNERABILITY,
    rarity: Rarity.RARE,
    requireAttunement: { needsAttunement: true },
    en: (equipment: string) =>
      `${equipment} of vulnerability, ${damageType.values.en}`,
    fr: (equipment: string) =>
      `${equipment} de vulnérabilité, ${damageType.values.fr}`,
    buff: {
      damageTypeResistance: [damageType.key],
      damageTypeVulnerability: vulnerabilities.map((dt) => dt.key),
      descriptionEn: {
        paragraphs: [
          {
            content: [
              `While wearing this armor, you have resistance to ${damageType.values.en} damage.`,
              `<strong>Curse.</strong> This armor is cursed, a fact that is revealed only when an Identify spell is cast on the armor or you attune to it. Attuning to the armor curses you until you are targeted by the Remove Curse spell or similar magic; removing the armor fails to end the curse. While cursed, you have vulnerability to ${vulnerabilities
                .map((dt) => dt.values.en)
                .join(" and ")} damage.`,
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              `Lorsque vous portez cette armure, vous êtes résistant aux dégâts ${damageType.values.frPlural}.`,
              `<strong>Malédiction.</strong> Cette armure est maudite, un fait qui n'est révélé que lorsqu'un sort d'Identification est lancé sur elle ou que vous vous y harmonisez. L'harmonisation avec l'armure vous maudit jusqu'à ce que vous soyez la cible d'un sort Lever une malédiction ou d'une magie similaire; retirer l'armure ne met pas fin à la malédiction. Tant que vous êtes maudit, vous êtes vulnérable aux dégâts ${vulnerabilities
                .map((dt) => dt.values.frPlural)
                .join(" et ")}.`,
            ],
          },
        ],
      },
    },
  };
});

export const MITHRAL_BUFF: EquipmentBuff = {
  name: BuffName.MITHRAL,
  rarity: Rarity.UNCOMMON,
  requireAttunement: { needsAttunement: false },
  en: (equipment: string) => `Mithral ${equipment}`,
  fr: (equipment: string) => `${equipment} de mithral`,
  buff: {
    skillDisadvantage: [],
    strengthRequirement: 0,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Mithral is a light, flexible metal. A mithral breastplate can be worn under normal clothes. If the armor normally imposes disadvantage on Dexterity (Stealth) checks or has a Strength requirement, the mithral version of the armor doesn't.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Le mithral est un métal léger et flexible. Une cuirasse en mithral peut se porter sous des vêtements ordinaires. Si l'armure impose normalement un désavantage aux jets de Dextérité (Discrétion) ou requiert une Force, la version en mithral n'en impose aucun.",
          ],
        },
      ],
    },
  },
};

export const BERSERKER_AXE_BUFF: EquipmentBuff = {
  name: BuffName.BERSERKER_AXE,
  rarity: Rarity.RARE,
  requireAttunement: { needsAttunement: true },
  en: (equipment: string) => `Berserker ${equipment}`,
  fr: (equipment: string) => `${equipment} dansante`,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You can take a Bonus Action to toss this magic weapon into the air. When you do so, the weapon begins to hover, flies up to 30 feet, and attacks one creature of your choice within 5 feet of itself. The weapon uses your attack roll and adds your ability modifier to damage rolls.",
            "While the weapon hovers, you can take a Bonus Action to cause it to fly up to 30 feet to another spot within 30 feet of you. As part of the same Bonus Action, you can cause the weapon to attack one creature within 5 feet of the weapon.",
            "After the hovering weapon attacks for the fourth time, it flies back to you and tries to return to your hand. If you have no hand free, the weapon falls to the ground in your space. If the weapon has no unobstructed path to you, it moves as close to you as it can and then falls to the ground. It also ceases to hover if you grasp it or are more than 30 feet away from it.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous pouvez utiliser une action bonus pour lancer cette arme magique en l'air. L'arme se met alors à planer, parcourt une distance maximale de 30 pieds et attaque une créature de votre choix située à moins de 5 pieds. Les dégâts sont calculés à l'aide de votre jet d'attaque et de votre modificateur de caractéristique.",
            "Pendant que l'arme plane, vous pouvez effectuer une action bonus pour la faire voler jusqu'à 30 pieds vers un autre endroit situé à moins de 30 pieds de vous. Toujours par cette action bonus, vous pouvez faire attaquer une créature située à moins de 5 pieds de l'arme.",
            "Après sa quatrième attaque, l'arme en vol stationnaire revient vers vous et tente de se poser sur votre main. Si vous n'avez pas de main libre, elle tombe au sol dans votre espace. Si aucun obstacle ne l'empêche de vous atteindre, elle se rapproche au maximum avant de retomber. Elle cesse également de léviter si vous la saisissez ou si vous vous trouvez à plus de 30 pieds d'elle.",
          ],
        },
      ],
    },
  },
};

export const DANCING_SWORD_BUFF: EquipmentBuff = {
  name: BuffName.DANCING_SWORD,
  rarity: Rarity.VERY_RARE,
  requireAttunement: { needsAttunement: true },
  en: (equipment: string) => `Dancing ${equipment}`,
  fr: (equipment: string) => `${equipment} dansante`,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You can take a Bonus Action to toss this magic weapon into the air. When you do so, the weapon begins to hover, flies up to 30 feet, and attacks one creature of your choice within 5 feet of itself. The weapon uses your attack roll and adds your ability modifier to damage rolls.",
            "While the weapon hovers, you can take a Bonus Action to cause it to fly up to 30 feet to another spot within 30 feet of you. As part of the same Bonus Action, you can cause the weapon to attack one creature within 5 feet of the weapon.",
            "After the hovering weapon attacks for the fourth time, it flies back to you and tries to return to your hand. If you have no hand free, the weapon falls to the ground in your space. If the weapon has no unobstructed path to you, it moves as close to you as it can and then falls to the ground. It also ceases to hover if you grasp it or are more than 30 feet away from it.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous pouvez utiliser une action bonus pour lancer cette arme magique en l'air. L'arme se met alors à planer, parcourt une distance maximale de 30 pieds et attaque une créature de votre choix située à moins de 5 pieds. Les dégâts sont calculés à l'aide de votre jet d'attaque et de votre modificateur de caractéristique.",
            "Pendant que l'arme plane, vous pouvez effectuer une action bonus pour la faire voler jusqu'à 30 pieds vers un autre endroit situé à moins de 30 pieds de vous. Toujours par cette action bonus, vous pouvez faire attaquer une créature située à moins de 5 pieds de l'arme.",
            "Après sa quatrième attaque, l'arme en vol stationnaire revient vers vous et tente de se poser sur votre main. Si vous n'avez pas de main libre, elle tombe au sol dans votre espace. Si aucun obstacle ne l'empêche de vous atteindre, elle se rapproche au maximum avant de retomber. Elle cesse également de léviter si vous la saisissez ou si vous vous trouvez à plus de 30 pieds d'elle.",
          ],
        },
      ],
    },
  },
};

export const DEFENDER_SWORD_BUFF: EquipmentBuff = {
  name: BuffName.DEFENDER,
  rarity: Rarity.LEGENDARY,
  requireAttunement: { needsAttunement: true },
  en: (equipment: string) => `Defender ${equipment}`,
  fr: (equipment: string) => `${equipment} protectrice`,
  buff: {
    damageBonus: +3,
    attackBonus: +3,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You gain a +3 bonus to attack and damage rolls made with this magic weapon.",
            "The first time you attack with the sword on each of your turns, you can transfer some or all of the sword’s bonus to your Armor Class, instead of using the bonus on any attacks that turn. For example, you could reduce the bonus to your attack and damage rolls to +1 and gain a +2 bonus to AC. The adjusted bonuses remain in effect until the start of your next turn, although you must hold the sword to gain a bonus to AC from it.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un bonus de +3 aux jets d'attaque et de dégâts effectués avec cette arme magique.",
            "La première fois que vous attaquez avec l'épée à chaque tour, vous pouvez transférer une partie ou la totalité du bonus de l'épée à votre classe d'armure, au lieu d'utiliser le bonus pour vos attaques ce tour-ci. Par exemple, vous pourriez réduire le bonus à vos jets d'attaque et de dégâts à +1 et bénéficier d'un bonus de +2 à la CA. Les bonus ajustés restent en vigueur jusqu'au début de votre prochain tour, bien que vous deviez tenir l'épée pour bénéficier d'un bonus de CA provenant de celle-ci.",
          ],
        },
      ],
    },
  },
};

export const DRAGON_SLAYER_BUFF: EquipmentBuff = {
  name: BuffName.DRAGONSLAYER,
  rarity: Rarity.RARE,
  requireAttunement: { needsAttunement: true },
  en: (equipment: string) => `Dragon Slayer ${equipment}`,
  fr: (equipment: string) => `${equipment} tueuse de dragon`,
  buff: {
    damageBonus: +1,
    attackBonus: +1,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You gain a +1 bonus to attack and damage rolls made with this magic weapon.",
            'When you hit a dragon with this weapon, the dragon takes an extra 3d6 Slashing damage. For the purpose of this weapon, "dragon" refers to any creature with the dragon type, including dragon turtles and wyverns.',
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un bonus de +1 aux jets d'attaque et de dégâts effectués avec cette arme magique.",
            "Lorsque vous touchez un dragon avec cette arme, le dragon subit 3d6 dégâts tranchants supplémentaires. Aux fins de cette arme, « dragon » fait référence à toute créature de type dragon, y compris les tortues-dragon et les wyvernes.",
          ],
        },
      ],
    },
  },
};

export const FLAME_TONGUE_BUFF: EquipmentBuff = {
  name: BuffName.FLAME_TONGUE,
  rarity: Rarity.RARE,
  requireAttunement: { needsAttunement: true },
  en: (equipment: string) => `Flame Tongue ${equipment}`,
  fr: (equipment: string) => `${equipment} enflammée`,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "While holding this magic weapon, you can take a Bonus Action and use a command word to cause flames to engulf the damage-dealing part of the weapon. These flames shed Bright Light in a 40-foot radius and Dim Light for an additional 40 feet. While the weapon is ablaze, it deals an extra 2d6 Fire damage on a hit. The flames last until you take a Bonus Action to issue the command again or until you drop, stow, or sheathe the weapon.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsque vous tenez cette arme magique, vous pouvez utiliser une action bonus et un mot de commande pour enflammer la partie de l'arme qui inflige des dégâts. Ces flammes émettent une lumière vive dans un rayon de 40 pieds et une lumière tamisée sur 40 pieds supplémentaires. Tant que l'arme est enflammée, elle inflige 2d6 dégâts de feu supplémentaires lorsqu'elle touche une cible. Les flammes durent jusqu'à ce que vous utilisiez une action bonus pour donner à nouveau le commandement ou jusqu'à ce que vous laissiez tomber, rangiez ou fourriez l'arme.",
          ],
        },
      ],
    },
  },
};

export const FROST_BRAND_BUFF: EquipmentBuff = {
  name: BuffName.FROST_BRAND,
  rarity: Rarity.VERY_RARE,
  requireAttunement: { needsAttunement: true },
  en: (equipment: string) => `Frost Brand ${equipment}`,
  fr: (equipment: string) => `Fer gelé, ${equipment}`,
  buff: {
    damageResistance: [DamageType.FIRE],

    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When you hit with an attack roll using this magic weapon, the target takes an extra 1d6 Cold damage. In addition, while you hold the weapon, you have Resistance to Fire damage.",
            "In freezing temperatures, the weapon sheds Bright Light in a 10-foot radius and Dim Light for an additional 10 feet.",
            "When you draw this weapon, you can extinguish all nonmagical flames within 30 feet of yourself. Once used, this property can’t be used again for 1 hour.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsque vous touchez une cible avec un jet d'attaque effectué avec cette arme magique, la cible subit 1d6 dégâts de froid supplémentaires. De plus, tant que vous tenez l'arme, vous bénéficiez d'une résistance aux dégâts de feu.",
            "Par temps glacial, l'arme émet une lumière vive dans un rayon de 10 pieds et une lumière tamisée sur 10 pieds supplémentaires.",
            "Lorsque vous sortez cette arme, vous pouvez éteindre toutes les flammes non magiques situées à moins de 30 pieds de vous. Une fois cette propriété utilisée, elle ne peut pas l'être à nouveau avant 1 heure.",
          ],
        },
      ],
    },
  },
};

export const GIANT_SLAYER_BUFF: EquipmentBuff = {
  name: BuffName.GIANT_SLAYER,
  rarity: Rarity.RARE,

  requireAttunement: { needsAttunement: false },
  en: (equipment: string) => `Giant Slayer ${equipment}`,
  fr: (equipment: string) => `${equipment} tueuse de géant`,
  buff: {
    damageBonus: +1,
    attackBonus: +1,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You gain a +1 bonus to attack and damage rolls made with this magic weapon.",
            `When you hit a giant with it, the giant takes an extra 2d6 damage of the weapon's type and must succeed oa DC 15 Strength saving throw or fall prone. For the purpose of this weapon, "giant" refers to any creature with the giant type, including ettins and trolls.`,
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un bonus de +1 aux jets d'attaque et de dégâts effectués avec cette arme magique.",
            `Lorsque vous touchez un géant avec cette arme, le géant subit 2d6 dégâts supplémentaires du type de l'arme et doit réussir un jet de sauvegarde de Force DC 15 ou tomber à terre. Aux fins de cette arme, « géant » fait référence à toute créature de type géant, y compris les ettins et les trolls.`,
          ],
        },
      ],
    },
  },
};

export const HOLY_AVENGER_BUFF: EquipmentBuff = {
  name: BuffName.HOLY_AVENGER,
  rarity: Rarity.LEGENDARY,
  requireAttunement: {
    needsAttunement: true,
    condition: (character) =>
      meetsClassAtunementCondition(character, [ClassName.PALADIN]),
    en: "requires attunement by a Paladin",
    fr: "harmonisation requise avec un Paladin",
  },
  en: (equipment: string) => `Holy Avenger ${equipment}`,
  fr: (equipment: string) => `${equipment} vengeresse sacrée`,
  buff: {
    damageBonus: +3,
    attackBonus: +3,
    spellSavingThrowAdvantage: true,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You gain a +3 bonus to attack and damage rolls made with this magic weapon. When you hit a fiend or an undead with it, that creature takes an extra 2d10 radiant damage.",
            "While you hold the drawn sword, it creates an aura in a 10-foot radius around you. You and all creatures friendly to you in the aura have advantage on saving throws against spells and other magical effects. If you have 17 or more levels in the paladin class, the radius of the aura increases to 30 feet.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un bonus de +3 aux jets d'attaque et de dégâts effectués avec cette arme magique. Lorsque vous touchez un démon ou un mort-vivant avec cette arme, cette créature subit 2d10 dégâts radiants supplémentaires.",
            "Tant que vous tenez l'épée dégainée, elle crée une aura dans un rayon de 10 pieds autour de vous. Vous et toutes les créatures amies situées dans l'aura bénéficiez d'un avantage aux jets de sauvegarde contre les sorts et autres effets magiques. Si vous avez 17 niveaux ou plus dans la classe Paladin, le rayon de l'aura augmente à 30 pieds.",
          ],
        },
      ],
    },
  },
};

export const LUCK_BLADE_BUFF: EquipmentBuff = {
  name: BuffName.LUCK_BLADE,
  rarity: Rarity.LEGENDARY,
  requireAttunement: {
    needsAttunement: true,
  },
  en: (equipment: string) => `Luck Blade ${equipment}`,
  fr: (equipment: string) => `Lame porte-bonheur, ${equipment}`,
  buff: {
    damageBonus: 1,
    attackBonus: 1,
    savingThrowBonus: 1,
    uses: {
      amount: rechargeChargesBasedOnDiceRoll(4, -1),
      recharge: SlotRecharge.NONE,
      rechargeAmount: 0,
    },
    spells: [{ name: SpellName.WISH, cost: 1 }],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You gain a +1 bonus to attack and damage rolls made with this magic weapon. While the sword is on your person, you also gain a +1 bonus to saving throws.",
            "<strong>Luck.</strong> If the sword is on your person, you can call on its luck (no action required) to reroll one attack roll, ability check, or saving throw you dislike. You must use the second roll. This property can't be used again until the next dawn.",
            "<strong>Wish.</strong> The sword has 1d4–1 charges. While holding it, you can use an action to expend 1 charge and cast the Wish spell from it. This property can't be used again until the next dawn. The sword loses this property if it has no charges.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un bonus de +1 aux jets d'attaque et de dégâts effectués avec cette arme magique. Tant que l'épée est sur vous, vous bénéficiez également d'un bonus de +1 aux jets de sauvegarde.",
            "<strong>Chance.</strong> Si l'épée est sur vous, vous pouvez faire appel à sa chance (aucune action requise) pour relancer un jet d'attaque, un test de caractéristique ou un jet de sauvegarde que vous n'aimez pas. Vous devez utiliser le deuxième jet. Cette propriété ne peut pas être utilisée à nouveau avant la prochaine aube.",
            "<strong>Souhait.</strong> L'épée a 1d4–1 charges. Tant que vous la tenez, vous pouvez utiliser une action pour dépenser 1 charge et lancer le sort Souhait à partir de celle-ci. Cette propriété ne peut pas être utilisée à nouveau avant la prochaine aube. L'épée perd cette propriété si elle n'a plus de charges.",
          ],
        },
      ],
    },
  },
};

export const NINE_LIVES_STEALER_BUFF: EquipmentBuff = {
  name: BuffName.NINE_LIVES_STEALER,
  rarity: Rarity.VERY_RARE,
  requireAttunement: {
    needsAttunement: true,
  },
  en: (equipment: string) => `Nine Lives Stealer ${equipment}`,
  fr: (equipment: string) => `${equipment} voleuse de vies`,
  buff: {
    damageBonus: 2,
    attackBonus: 2,
    uses: {
      amount: rechargeChargesBasedOnDiceRoll(8, 1),
      recharge: SlotRecharge.NONE,
      rechargeAmount: 0,
    },
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You gain a +2 bonus to attack rolls and damage rolls made with this magic weapon.",
            "<strong>Life Stealing.</strong> The weapon has 1d8 + 1 charges. When you attack a creature that has fewer than 100 Hit Points with this weapon and roll a 20 on the d20 for the attack roll, the creature must succeed on a DC 15 Constitution saving throw or be slain instantly as the sword tears its life force from its body. Constructs and Undead succeed on the save automatically. The weapon loses 1 charge if the creature is slain. When the weapon has no charges remaining, it loses this property.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un bonus de +2 aux jets d'attaque et de dégâts effectués avec cette arme magique.",
            "<strong>Vol de vie.</strong> L'arme a 1d8 + 1 charges. Lorsque vous attaquez une créature qui a moins de 100 points de vie avec cette arme et que vous obtenez un 20 naturel sur le d20 pour le jet d'attaque, la créature doit réussir un jet de sauvegarde de Constitution DC 15 ou être tuée instantanément lorsque l'épée arrache sa force vitale de son corps. Les construits et les morts-vivants réussissent automatiquement le jet de sauvegarde. L'arme perd 1 charge si la créature est tuée. Lorsque l'arme n'a plus de charges, elle perd cette propriété.",
          ],
        },
      ],
    },
  },
};

export const SWORD_OF_LIFE_STEALING_BUFF: EquipmentBuff = {
  name: BuffName.SWORD_OF_LIFE_STEALING,
  rarity: Rarity.RARE,
  requireAttunement: {
    needsAttunement: true,
  },
  en: (equipment: string) => `${equipment} of Life Stealing`,
  fr: (equipment: string) => `${equipment} voleuse de vie`,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When you attack a creature with this magic weapon and roll a 20 on the attack roll, that target takes an extra 10 necrotic damage if it isn't a construct or an undead. You also gain 10 temporary hit points.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsque vous attaquez une créature avec cette arme magique et que vous obtenez un 20 naturel sur le jet d'attaque, cette cible subit 10 points de dégâts nécrotiques supplémentaires si ce n'est pas un construit ou un mort-vivant. Vous gagnez également 10 points de vie temporaires.",
          ],
        },
      ],
    },
  },
};

export const SWORD_OF_SHARPNESS_BUFF: EquipmentBuff = {
  name: BuffName.SWORD_OF_SHARPNESS,
  rarity: Rarity.VERY_RARE,
  requireAttunement: {
    needsAttunement: true,
  },
  en: (equipment: string) => `${equipment} of Sharpness`,
  fr: (equipment: string) => `${equipment} tranchante`,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When you attack an object with this magic sword and hit, maximize your weapon damage dice against the target.",
            "When you attack a creature with this weapon and roll a 20 on the attack roll, that target takes an extra 14 slashing damage. Then roll another d20. If you roll a 20, you lop off one of the target's limbs, with the effect of such loss determined by the GM. If the creature has no limb to sever, you lop off a portion of its body instead.",
            "In addition, you can speak the sword's command word to cause the blade to shed bright light in a 10-foot radius and dim light for an additional 10 feet. Speaking the command word again or sheathing the sword puts out the light.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsque vous attaquez un objet avec cette épée magique et que vous le touchez, vous maximisez les dés de dégâts de votre arme contre la cible.",
            "Lorsque vous attaquez une créature avec cette arme et que vous obtenez un 20 naturel sur le jet d'attaque, cette cible subit 14 points de dégâts tranchants supplémentaires. Lancez ensuite un autre d20. Si vous obtenez un 20, vous tranchez l'un des membres de la cible, l'effet de cette perte étant déterminé par le MJ. Si la créature n'a pas de membre à sectionner, vous coupez une partie de son corps à la place.",
            "De plus, vous pouvez prononcer le mot de commande de l'épée pour faire émettre à la lame une lumière vive dans un rayon de 10 pieds et une lumière tamisée sur 10 pieds supplémentaires. Prononcer à nouveau le mot de commande ou fourrer l'épée éteint la lumière.",
          ],
        },
      ],
    },
  },
};

export const SWORD_OF_VENGEANCE_BUFF: EquipmentBuff = {
  name: BuffName.SWORD_OF_VENGEANCE,
  rarity: Rarity.UNCOMMON,
  requireAttunement: {
    needsAttunement: true,
  },
  en: (equipment: string) => `${equipment} of Sharpness`,
  fr: (equipment: string) => `${equipment} tranchante`,
  buff: {
    attackBonus: +1,
    damageBonus: +1,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You gain a +1 bonus to attack and damage rolls made with this magic weapon.",
            "<strong>Curse.</strong> This sword is cursed and possessed by a vengeful spirit. Becoming attuned to it extends the curse to you. As long as you remain cursed, you are unwilling to part with the sword, keeping it on your person at all times. While attuned to this weapon, you have disadvantage on attack rolls made with weapons other than this one.",
            "In addition, while the sword is on your person, you must succeed on a DC 15 Wisdom saving throw whenever you take damage in combat. On a failed save, you must attack the creature that damaged you until you drop to 0 hit points or it does, or until you can't reach the creature to make a melee attack against it.",
            "You can break the curse in the usual ways. Alternatively, casting Banishment on the sword forces the vengeful spirit to leave it. The sword then becomes a +1 weapon with no other properties.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un bonus de +1 aux jets d'attaque et de dégâts effectués avec cette arme magique.",
            "<strong>Malédiction.</strong> Cette épée est maudite et possédée par un esprit vengeur. S'y harmoniser étend la malédiction à vous-même. Tant que vous restez maudit, vous ne voulez pas vous séparer de l'épée, la gardant sur vous en tout temps. Tant que vous êtes harmonisé avec cette arme, vous avez un désavantage aux jets d'attaque effectués avec des armes autres que celle-ci.",
            "De plus, tant que l'épée est sur vous, vous devez réussir un jet de sauvegarde de Sagesse DC 15 chaque fois que vous subissez des dégâts au combat. En cas d'échec, vous devez attaquer la créature qui vous a infligé des dégâts jusqu'à ce que vous tombiez à 0 point de vie ou qu'elle le fasse, ou jusqu'à ce que vous ne puissiez plus atteindre la créature pour lui porter une attaque de mêlée.",
            "Vous pouvez briser la malédiction de la manière habituelle. Alternativement, lancer Bannissement sur l'épée force l'esprit vengeur à la quitter. L'épée devient alors une arme +1 sans autres propriétés.",
          ],
        },
      ],
    },
  },
};

export const SWORD_OF_WOUNDING_BUFF: EquipmentBuff = {
  name: BuffName.SWORD_OF_WOUNDING,
  rarity: Rarity.RARE,
  requireAttunement: {
    needsAttunement: true,
  },
  en: (equipment: string) => `${equipment} of Wounding`,
  fr: (equipment: string) => `${equipment} mordante`,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Hit points lost to this weapon's damage can be regained only through a short or long rest, rather than by regeneration, magic, or any other means.",
            "Once per turn, when you hit a creature with an attack using this magic weapon, you can wound the target. At the start of each of the wounded creature's turns, it takes 1d4 necrotic damage for each time you've wounded it, and it can then make a DC 15 Constitution saving throw, ending the effect of all such wounds on itself on a success. Alternatively, the wounded creature, or a creature within 5 feet of it, can use an action to make a DC 15 Wisdom (Medicine) check, ending the effect of such wounds on it on a success.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Les points de vie perdus à cause des dégâts de cette arme ne peuvent être récupérés que par un repos court ou long, et non par régénération, magie ou tout autre moyen.",
            "Une fois par tour, lorsque vous touchez une créature avec une attaque utilisant cette arme magique, vous pouvez blesser la cible. Au début de chacun des tours de la créature blessée, elle subit 1d4 dégâts nécrotiques pour chaque fois que vous l'avez blessée, et elle peut alors effectuer un jet de sauvegarde de Constitution DC 15, mettant fin à l'effet de toutes ces blessures sur elle en cas de réussite. Alternativement, la créature blessée, ou une créature située à moins de 5 pieds d'elle, peut utiliser une action pour effectuer un test de Sagesse (Médecine) DC 15, mettant fin à l'effet de ces blessures sur elle en cas de réussite.",
          ],
        },
      ],
    },
  },
};

export const VICIOUS_WEAPON_BUFF: EquipmentBuff = {
  name: BuffName.VICIOUS_WEAPON,
  rarity: Rarity.RARE,
  requireAttunement: {
    needsAttunement: false,
  },
  en: (equipment: string) => `Vicious ${equipment}`,
  fr: (equipment: string) => `Arme vicieuse, ${equipment}`,
  buff: {
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "When you roll a 20 on your attack roll with this magic weapon, the target takes an extra 7 damage of the weapon’s type.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Lorsque vous obtenez un 20 naturel sur votre jet d'attaque avec cette arme magique, la cible subit 7 points de dégâts supplémentaires du type de l'arme.",
          ],
        },
      ],
    },
  },
};

export const VORPAL_SWORD_BUFF: EquipmentBuff = {
  name: BuffName.VORPAL_SWORD,
  rarity: Rarity.LEGENDARY,
  requireAttunement: {
    needsAttunement: true,
  },
  en: (equipment: string) => `Vorpal ${equipment}`,
  fr: (equipment: string) => `${equipment} vorpale`,
  buff: {
    damageBonus: +3,
    attackBonus: +3,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You gain a +3 bonus to attack and damage rolls made with this magic weapon. In addition, the weapon ignores resistance to Slashing damage.",
            "When you attack a creature that has at least one head with this weapon and roll a 20 on the attack roll, you cut off one of the creature's heads. The creature dies if it can't survive without the lost head. A creature is immune to this effect if it is immune to slashing damage, doesn't have or need a head, has legendary actions, or the GM decides that the creature is too big for its head to be cut off with this weapon. Such a creature instead takes an extra 6d8 slashing damage from the hit.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous bénéficiez d'un bonus de +3 aux jets d'attaque et de dégâts effectués avec cette arme magique. De plus, l'arme ignore la résistance aux dégâts tranchants.",
            "Lorsque vous attaquez une créature qui a au moins une tête avec cette arme et que vous obtenez un 20 naturel sur le jet d'attaque, vous lui tranchez l'une de ses têtes. La créature meurt si elle ne peut pas survivre sans la tête perdue. Une créature est immunisée contre cet effet si elle est immunisée aux dégâts tranchants, n'a pas ou n'a pas besoin d'une tête, possède des actions légendaires, ou si le MJ décide que la créature est trop grande pour que sa tête puisse être tranchée avec cette arme. Une telle créature subit à la place 6d8 dégâts tranchants supplémentaires à cause du coup.",
          ],
        },
      ],
    },
  },
};

export const WEAPON_OF_WARNING_BUFF: EquipmentBuff = {
  name: BuffName.WEAPON_OF_WARNING,
  rarity: Rarity.UNCOMMON,
  requireAttunement: {
    needsAttunement: true,
  },
  en: (equipment: string) => `Weapon of Warning, ${equipment}`,
  fr: (equipment: string) => `Arme vigilante, ${equipment}`,
  buff: {
    initiativeAdvantage: true,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "This magic weapon warns you of danger. While the weapon is on your person, you have advantage on initiative rolls. In addition, you and any of your companions within 30 feet of you can't be surprised, except when incapacitated by something other than nonmagical sleep. The weapon magically awakens you and your companions within range if any of you are sleeping naturally when combat begins.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Cette arme magique vous avertit du danger. Tant que l'arme est sur vous, vous avez un avantage aux jets d'initiative. De plus, vous et tous vos compagnons situés à moins de 30 pieds de vous ne pouvez pas être surpris, sauf si vous êtes incapables d'agir pour une raison autre qu'un sommeil non magique. L'arme vous réveille magiquement, ainsi que vos compagnons à portée, si l'un d'entre vous dort naturellement lorsque le combat commence.",
          ],
        },
      ],
    },
  },
};

export const BUFFS_2014_RULES: EquipmentBuff[] = [
  ADAMANTINE_BUFF,
  ...DRAGON_BUFFS,
  MARINERS_ARMOR_BUFF,
  ...RESISTANCE_BUFFS,
  ...VULNERABILITY_BUFFS,
  ...BONUS_BUFFS,
  MITHRAL_BUFF,
  DANCING_SWORD_BUFF,
  DEFENDER_SWORD_BUFF,
  DRAGON_SLAYER_BUFF,
  FLAME_TONGUE_BUFF,
  FROST_BRAND_BUFF,
  GIANT_SLAYER_BUFF,
  HOLY_AVENGER_BUFF,
  LUCK_BLADE_BUFF,
  SWORD_OF_LIFE_STEALING_BUFF,
  SWORD_OF_SHARPNESS_BUFF,
  SWORD_OF_VENGEANCE_BUFF,
  SWORD_OF_WOUNDING_BUFF,
  VICIOUS_WEAPON_BUFF,
  VORPAL_SWORD_BUFF,
  WEAPON_OF_WARNING_BUFF,
];
