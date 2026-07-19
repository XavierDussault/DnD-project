import {
  ARMOR_CATEGORIES,
  CHAIN_MAIL,
  CHAIN_SHIRT,
  HIDE,
  PLATE,
  SHIELD,
  STUDDED_LEATHER,
} from "~dtos/constants/equipment/armor-category";
import { Armor } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { ArmorType } from "~dtos/enums/armor-type";
import { DamageType } from "~dtos/enums/damage-type";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { ABYSSAL, PRIMORDIAL } from "~dtos/enums/languages/languages";
import { SkillName } from "~dtos/enums/skill-name";
import { Source } from "~dtos/enums/source";
import ArmorCategory from "~dtos/types/armor-category.type";
import EquipmentBuff from "~dtos/types/equipment-buff.type";
import { resolveBuffValue } from "~dtos/utils/buffsUtils";
import {
  ADAMANTINE_BUFF,
  BONUS_BUFFS,
  MARINERS_ARMOR_BUFF,
  MITHRAL_BUFF,
  RESISTANCE_BUFFS,
  VULNERABILITY_BUFFS,
} from "./buffs-2014";

const base = (
  rarity: Rarity,
  descriptionEn: string[],
  descriptionFr: string[],
  armorCategory: ArmorCategory,
  needsAttunement = false,
  attunement?: {
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  },
) => ({
  rarity,
  image: "https://www.dndbeyond.com/attachments/2/666/armor.jpg",
  canStack: false,
  equipmentType: EquipmentType.ARMOR,
  requireAttunement: {
    needsAttunement,
    ...attunement,
  },
  armorCategory,
  ...armorCategory,
  isContainer: false,
  isMagical: true,
  alwaysProficient: false,
  source: Source.DUNGEON_MASTER_GUIDE,
  edition: 2014 as const,
  descriptionEn: {
    paragraphs: [
      {
        content: descriptionEn,
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: descriptionFr,
      },
    ],
  },
});

const mapArmorsWithBuffs = (baseArmor: Armor, buff: EquipmentBuff) => ({
  ...base(
    resolveBuffValue(buff.rarity, baseArmor),
    [],
    [],
    baseArmor.armorCategory,
  ),
  name: baseArmor.name,
  requireAttunement: buff.requireAttunement,
  buff: buff.name,
  ...buff.buff,
  attackBonus: resolveBuffValue(buff.buff.attackBonus, baseArmor),
  damageBonus: resolveBuffValue(buff.buff.damageBonus, baseArmor),
  armorClassBonus: resolveBuffValue(buff.buff.armorClassBonus, baseArmor),
  descriptionEn: resolveBuffValue(buff.buff.descriptionEn, baseArmor),
  descriptionFr: resolveBuffValue(buff.buff.descriptionFr, baseArmor),
});

const BASE_ARMORS_2014: Armor[] = ARMOR_CATEGORIES.map((armorCategory) => ({
  ...armorCategory,
  image: "https://www.dndbeyond.com/attachments/2/666/armor.jpg",
  canStack: false,
  name: armorCategory.name,
  armorCategory,
  weight: armorCategory.weight,
  equipmentType: EquipmentType.ARMOR,
  requireAttunement: { needsAttunement: false },
  isMagical: false,
  rarity: Rarity.COMMON,
  alwaysProficient: false,
  isContainer: false,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
}));

const armorOnly = BASE_ARMORS_2014.filter(
  (armor) => armor.armorCategory.armorType !== ArmorType.SHIELDS,
);

const metalArmors = armorOnly.filter(
  (armor) =>
    (armor.armorCategory.armorType === ArmorType.MEDIUM &&
      armor.armorCategory.name !== ArmorCategoryName.HIDE) ||
    armor.armorCategory.armorType === ArmorType.HEAVY,
);

const ARMORS_WITH_BUFFS: Armor[] = [
  metalArmors.flatMap((baseArmor) =>
    [ADAMANTINE_BUFF, MITHRAL_BUFF].flatMap((buff) =>
      mapArmorsWithBuffs(baseArmor, buff),
    ),
  ),
  armorOnly.flatMap((baseArmor) =>
    [...RESISTANCE_BUFFS, ...VULNERABILITY_BUFFS, MARINERS_ARMOR_BUFF].flatMap(
      (buff) => mapArmorsWithBuffs(baseArmor, buff),
    ),
  ),
  BASE_ARMORS_2014.flatMap((baseArmor) =>
    BONUS_BUFFS.flatMap((buff) => mapArmorsWithBuffs(baseArmor, buff)),
  ),
].flat();

export const ARMORS_2014: Armor[] = [
  ...BASE_ARMORS_2014,
  ...ARMORS_WITH_BUFFS,
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While holding this Shield, you can take a Bonus Action to cause it to animate. The Shield leaps into the air and hovers in your space to protect you as if you were wielding it, leaving your hands free. The Shield remains animate for 1 minute, until you take a Bonus Action to end this effect, or until you die or have the Incapacitated condition, at which point the Shield falls to the ground or into your hand if you have one free.",
      ],
      [
        "Tout en tenant ce bouclier, vous pouvez utiliser une action bonus pour l'animer. Le bouclier saute dans les airs et flotte dans votre espace pour vous protéger comme si vous le brandissiez, laissant vos mains libres. Le bouclier reste animé pendant 1 minute, jusqu'à ce que vous utilisiez une action bonus pour mettre fin à cet effet, ou jusqu'à ce que vous mouriez ou ayez la condition d'Incapacité, auquel cas le bouclier tombe au sol ou dans votre main si vous en avez une de libre.",
      ],
      SHIELD,
      true,
    ),
    name: EquipmentName.ANIMATED_SHIELD,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "You have resistance to nonmagical damage while you wear this armor. Additionally, you can use an action to make yourself immune to nonmagical damage for 10 minutes or until you are no longer wearing the armor. Once this special action is used, it can't be used again until the next dawn.",
      ],
      [
        "Vous avez une résistance aux dégâts non magiques tant que vous portez cette armure. De plus, vous pouvez utiliser une action pour vous rendre immunisé aux dégâts non magiques pendant 10 minutes ou jusqu'à ce que vous ne portiez plus l'armure. Une fois cette action spéciale utilisée, elle ne peut plus être utilisée avant l'aube suivante.",
      ],
      PLATE,
      true,
    ),
    name: EquipmentName.ARMOR_OF_INVULNERABILITY,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "You gain a +2 bonus to Armor Class against ranged attack rolls while you wield this Shield. This bonus is in addition to the Shield’s normal bonus to AC.",
        "Whenever an attacker makes a ranged attack roll against a target within 5 feet of you, you can take a Reaction to become the target of the attack instead.",
      ],
      [
        "Vous gagnez un bonus de +2 à la Classe d'Armure contre les jets d'attaque à distance tant que vous brandissez ce bouclier. Ce bonus s'ajoute au bonus normal du bouclier à la CA.",
        "Chaque fois qu'un attaquant effectue un jet d'attaque à distance contre une cible située à moins de 5 pieds de vous, vous pouvez utiliser une réaction pour devenir la cible de l'attaque à la place.',",
      ],
      SHIELD,
      true,
    ),
    name: EquipmentName.ARROW_CATCHING_SHIELD,
    armorClassBonus: 2,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While wearing this armor, you gain a +1 bonus to AC, and you can understand and speak Abyssal. In addition, the armor’s clawed gauntlets turn unarmed strikes with your hands into magic weapons that deal slashing damage, with a +1 bonus to attack rolls and damage rolls and a damage die of 1d8.",
        "<strong>Curse.</strong> Once you don this cursed armor, you can’t doff it unless you are targeted by the remove curse spell or similar magic. While wearing the armor, you have disadvantage on attack rolls against demons and on saving throws against their spells and special abilities.",
      ],
      [
        "Lorsque vous portez cette armure, vous gagnez un bonus de +1 à la CA, et vous pouvez comprendre et parler l'abîme. De plus, les gantelets griffés de l'armure transforment les attaques à mains nues en armes magiques infligeant des dégâts tranchants, avec un bonus de +1 aux jets d'attaque et de dégâts et un dé de dégâts de 1d8.",
        "<strong>Malédiction.</strong> Une fois que vous avez enfilé cette armure maudite, vous ne pouvez plus l'enlever à moins d'être la cible du sort enlever malédiction ou d'une magie similaire. Tant que vous portez l'armure, vous avez un désavantage aux jets d'attaque contre les démons et aux jets de sauvegarde contre leurs sorts et capacités spéciales.",
      ],
      PLATE,
      true,
    ),
    name: EquipmentName.DEMON_ARMOR,
    armorClassBonus: 1,
    languages: [ABYSSAL],
  },
  ...[
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_BLACK,
      colorEn: "Black",
      colorFr: "Noir",
      damageType: DamageType.ACID,
      damageTypeEn: "Acid",
      damageTypeFr: "d'acide",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_BLUE,
      colorEn: "Blue",
      colorFr: "Bleu",
      damageType: DamageType.LIGHTNING,
      damageTypeEn: "Lightning",
      damageTypeFr: "de foudre",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_BRASS,
      colorEn: "Brass",
      colorFr: "Laiton",
      damageType: DamageType.FIRE,
      damageTypeEn: "Fire",
      damageTypeFr: "de feu",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_BRONZE,
      colorEn: "Bronze",
      colorFr: "Bronze",
      damageType: DamageType.LIGHTNING,
      damageTypeEn: "Lightning",
      damageTypeFr: "de foudre",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_COPPER,
      colorEn: "Copper",
      colorFr: "Cuivre",
      damageType: DamageType.ACID,
      damageTypeEn: "Acid",
      damageTypeFr: "d'acide",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_GOLD,
      colorEn: "Gold",
      colorFr: "Or",
      damageType: DamageType.FIRE,
      damageTypeEn: "Fire",
      damageTypeFr: "de feu",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_GREEN,
      colorEn: "Green",
      colorFr: "Vert",
      damageType: DamageType.POISON,
      damageTypeEn: "Poison",
      damageTypeFr: "de poison",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_RED,
      colorEn: "Red",
      colorFr: "Rouge",
      damageType: DamageType.FIRE,
      damageTypeEn: "Fire",
      damageTypeFr: "de feu",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_SILVER,
      colorEn: "Silver",
      colorFr: "Argent",
      damageType: DamageType.COLD,
      damageTypeEn: "Cold",
      damageTypeFr: "de froid",
    },
    {
      name: EquipmentName.DRAGON_SCALE_MAIL_WHITE,
      colorEn: "White",
      colorFr: "Blanc",
      damageType: DamageType.COLD,
      damageTypeEn: "Cold",
      damageTypeFr: "de froid",
    },
  ].map((dragonType) => ({
    ...base(
      Rarity.VERY_RARE,
      [
        "Dragon scale mail is made of the scales of one kind of dragon. Sometimes dragons collect their cast-off scales and gift them to humanoids. Other times, hunters carefully skin and preserve the hide of a dead dragon. In either case, dragon scale mail is highly valued.",
        `While wearing this armor, you gain a +1 bonus to AC, you have advantage on saving throws against the Frightful Presence and breath weapons of dragons, and you have resistance to ${dragonType.damageTypeEn} damage`,
        "Additionally, you can focus your senses as an action to magically discern the distance and direction to the closest dragon of the type of armor within 30 miles of you. This special action can't be used again until the next dawn.",
      ],
      [
        "L'armure d'écailles de dragon est fabriquée à partir des écailles d'un type de dragon. Parfois, les dragons recueillent leurs écailles tombées et les offrent aux humanoïdes. D'autres fois, des chasseurs dépècent soigneusement et conservent la peau d'un dragon mort. Dans les deux cas, l'armure d'écailles de dragon est très prisée.",
        `Lorsque vous portez cette armure, vous bénéficiez d'un bonus de +1 à la CA, vous avez l'avantage aux jets de sauvegarde contre la Présence terrifiante et les armes de souffle des dragons, et vous avez une résistance aux dégâts ${dragonType.damageTypeFr}.`,
        "De plus, vous pouvez concentrer vos sens en tant qu'action pour discerner magiquement la distance et la direction du dragon le plus proche du type de l'armure dans un rayon de 30 miles autour de vous. Cette action spéciale ne peut pas être utilisée à nouveau avant l'aube suivante.",
      ],
      HIDE,
    ),
    name: dragonType.name,
    rarity: Rarity.VERY_RARE,
    requireAttunement: { needsAttunement: false },
    armorClassBonus: 1,
    damageResistance: [{ type: dragonType.damageType }],
  })),
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While wearing this armor, you gain a +2 bonus to AC. In addition, if an effect moves you against your will along the ground, you can use your reaction to reduce the distance you are moved by up to 10 feet.",
      ],
      [
        "Lorsque vous portez cette armure, vous gagnez un bonus de +2 à la CA. De plus, si un effet vous déplace contre votre volonté le long du sol, vous pouvez utiliser votre réaction pour réduire la distance à laquelle vous êtes déplacé de jusqu'à 10 pieds.",
      ],
      PLATE,
    ),
    name: EquipmentName.DWARVEN_PLATE,
    armorClassBonus: 2,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "While wearing this armor, you gain a +3 bonus to AC, you are immune to fire damage, and you can understand and speak Primordial. In addition, you can stand on and walk across molten rock as if it were solid ground.",
      ],
      [
        "Lorsque vous portez cette armure, vous gagnez un bonus de +3 à la CA, vous êtes immunisé aux dégâts de feu, et vous pouvez comprendre et parler le primordial. De plus, vous pouvez vous tenir debout et marcher sur de la roche en fusion comme si c'était un sol solide.",
      ],
      CHAIN_MAIL,
      true,
    ),
    name: EquipmentName.EFREETI_CHAIN,
    armorClassBonus: 3,
    damageImmunity: [{ type: DamageType.FIRE }],
    languages: [PRIMORDIAL],
  },
  {
    ...base(
      Rarity.RARE,
      [
        "You gain a +1 bonus to AC while you wear this armor. You are considered proficient with this armor even if you lack proficiency with medium armor.",
      ],
      [
        "Vous gagnez un bonus de +1 à la CA tant que vous portez cette armure. Vous êtes considéré comme compétent avec cette armure même si vous n'avez pas la compétence avec les armures moyennes.",
      ],
      CHAIN_SHIRT,
    ),
    name: EquipmentName.ELVEN_CHAIN,
    armorClassBonus: 1,
    alwaysProficient: true,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "While wearing this armor, you gain a +1 bonus to Armor Class. You can also take a Bonus Action to cause the armor to assume the appearance of a normal set of clothing or some other kind of armor. You decide what it looks like—including color, style, and accessories—but the armor retains its normal bulk and weight. The illusory appearance lasts until you use this property again or doff the armor.",
      ],
      [
        "Lorsque vous portez cette armure, vous gagnez un bonus de +1 à la Classe d'Armure. Vous pouvez également utiliser une action bonus pour faire en sorte que l'armure prenne l'apparence d'un ensemble normal de vêtements ou d'un autre type d'armure. Vous décidez de son apparence, y compris la couleur, le style et les accessoires, mais l'armure conserve son volume et son poids normaux. L'apparence illusoire dure jusqu'à ce que vous utilisiez à nouveau cette propriété ou que vous enleviez l'armure.",
      ],
      STUDDED_LEATHER,
    ),
    name: EquipmentName.GLAMOURED_STUDDED_LEATHER,
    armorClassBonus: 1,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "While you're wearing this armor, you can speak its command word as an action to gain the effect of the Etherealness spell, which last for 10 minutes or until you remove the armor or use an action to speak the command word again. This property of the armor can't be used again until the next dawn.",
      ],
      [
        "Tant que vous portez cette armure, vous pouvez prononcer son mot de commande comme une action pour bénéficier de l'effet du sort Forme éthérée, qui dure 10 minutes ou jusqu'à ce que vous retiriez l'armure ou utilisiez une action pour prononcer à nouveau le mot de commande. Cette propriété de l'armure ne peut pas être utilisée à nouveau avant l'aube suivante.",
      ],
      PLATE,
      true,
    ),
    name: EquipmentName.PLATE_ARMOR_OF_ETHERREALNESS,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "While holding this Shield, you have Advantage on Initiative rolls and Wisdom (Perception) checks. The Shield is emblazoned with a symbol of an eye.",
      ],
      [
        "Tant que vous tenez ce bouclier, vous avez l'avantage sur les jets d'initiative et les tests de Sagesse (Perception). Le bouclier est orné d'un symbole d'œil.",
      ],
      SHIELD,
    ),
    name: EquipmentName.SENTINEL_SHIELD,
    skillAdvantage: [{ name: SkillName.PERCEPTION }],
    initiativeAdvantage: true,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "While holding this Shield, you have Resistance to damage from attacks made with Ranged weapons.",
        "<strong>Curse.</strong> This Shield is cursed. Attuning to it curses you until you are targeted by a Remove Curse spell or similar magic. Removing the Shield fails to end the curse on you. Whenever an attack with a Ranged weapon targets a creature within 10 feet of you, the curse causes you to become the target instead.",
      ],
      [
        "Tant que vous tenez ce bouclier, vous avez une résistance aux dégâts des attaques effectuées avec des armes à distance.",
        "<strong>Malédiction.</strong> Ce bouclier est maudit. S'y harmoniser vous maudit jusqu'à ce que vous soyez la cible d'un sort Enlever Malédiction ou d'une magie similaire. Retirer le bouclier ne met pas fin à la malédiction sur vous. Chaque fois qu'une attaque avec une arme à distance cible une créature dans un rayon de 10 pieds de vous, la malédiction vous fait devenir la cible à la place.",
      ],
      SHIELD,
      true,
    ),
    name: EquipmentName.SHIELD_OF_MISSILE_ATTRACTION,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While holding this Shield, you have Advantage on saving throws against spells and other magical effects, and spell attack rolls have Disadvantage against you.",
      ],
      [
        "Tant que vous tenez ce bouclier, vous avez l'avantage aux jets de sauvegarde contre les sorts et autres effets magiques, et les jets d'attaque de sorts ont un désavantage contre vous.",
      ],
      SHIELD,
      true,
    ),
    name: EquipmentName.SPELLGUARD_SHIELD,
    spellAndMagicAdvantage: true,
  },
];
