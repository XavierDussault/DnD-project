import Money from "~dtos/dto/money";
import { ArmorType } from "~dtos/enums/armor-type";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { MoneyType } from "~dtos/enums/money-type";
import { SkillName } from "~dtos/enums/skill-name";
import DescriptionText from "~dtos/utils/DescriptionText";

const STEALTH_DISADVANTAGE = { name: SkillName.STEALTH, en:"with armor worn", fr:"avec l'armure portée" };

export default interface ArmorCategory extends DescriptionText {
  name: ArmorCategoryName;
  armorType: ArmorType;
  armorClass: number;
  weight: number;
  cost: Money;
  strengthRequirement?: number;
  skillDisadvantage: {name: SkillName, en?: string, fr?: string}[];
}

export const BREASTPLATE: ArmorCategory = {
  name: ArmorCategoryName.BREASTPLATE,
  armorType: ArmorType.MEDIUM,
  armorClass: 14,
  weight: 20,
  cost: { value: 400, currency: MoneyType.GOLD },
  skillDisadvantage: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This armor consists of a fitted metal chest piece worn with supple leather. Although it leaves the legs and arms relatively unprotected, this armor provides good protection for the wearer's vital organs while leaving the wearer relatively unencumbered.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Cette armure se compose d'une pièce de poitrine en métal ajustée portée avec du cuir souple. Bien qu'elle laisse les jambes et les bras relativement non protégés, cette armure offre une bonne protection des organes vitaux du porteur tout en le laissant relativement peu encombré.",
        ],
      },
    ],
  },
};

export const CHAIN_MAIL: ArmorCategory = {
  name: ArmorCategoryName.CHAIN_MAIL,
  armorType: ArmorType.HEAVY,
  armorClass: 16,
  weight: 55,
  cost: { value: 75, currency: MoneyType.GOLD },
  strengthRequirement: 13,
  skillDisadvantage: [STEALTH_DISADVANTAGE],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Made of interlocking metal rings, chain mail includes a layer of quilted fabric worn underneath the mail to prevent chafing and to cushion the impact of blows. The suit includes gauntlets.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une cotte de mailles se compose d'anneaux de métal entrecroisés. Elle se porte sur une couche de tissu renforcé pour éviter les frottements et amortir les coups. L'armure comporte des gantelets.",
        ],
      },
    ],
  },
};
export const CHAIN_SHIRT: ArmorCategory = {
  name: ArmorCategoryName.CHAIN_SHIRT,
  armorType: ArmorType.MEDIUM,
  armorClass: 13,
  weight: 20,
  cost: { value: 50, currency: MoneyType.GOLD },
  skillDisadvantage: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Made of interlocking metal rings, a chain shirt is worn between layers of clothing or leather. This armor offers modest protection to the wearer's upper body and allows the sound of the rings rubbing against one another to be muffled by outer layers.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une chemise de mailles est faite d'anneaux métalliques entrecroisés. Elle est portée entre plusieurs couches de tissu ou de cuir. Cette armure offre une modeste protection au tronc de son porteur et le crissement des anneaux est étouffé par les couches qui les recouvrent.",
        ],
      },
    ],
  },
};
export const HALF_PLATE: ArmorCategory = {
  name: ArmorCategoryName.HALF_PLATE,
  armorType: ArmorType.MEDIUM,
  armorClass: 15,
  weight: 40,
  cost: { value: 750, currency: MoneyType.GOLD },
  skillDisadvantage: [STEALTH_DISADVANTAGE],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Half plate consists of shaped metal plates that cover most of the wearer's body. It does not include leg protection beyond simple greaves that are attached with leather straps.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Cette armure se compose de plaques de métal qui couvrent la majorité du corps de son porteur. Par contre, ses jambes sont seulement protégées par des grèves attachées par des lanières de cuir.",
        ],
      },
    ],
  },
};
export const HIDE: ArmorCategory = {
  name: ArmorCategoryName.HIDE,
  armorType: ArmorType.MEDIUM,
  armorClass: 12,
  weight: 12,
  cost: { value: 10, currency: MoneyType.GOLD },
  skillDisadvantage: [],
  descriptionEn: {
    paragraphs: [
      { content: ["This crude armor consists of thick furs and pelts."] },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Cette armure fruste se compose d'épaisses fourrures et peaux de bête.",
        ],
      },
    ],
  },
};
export const LEATHER: ArmorCategory = {
  name: ArmorCategoryName.LEATHER,
  armorType: ArmorType.LIGHT,
  armorClass: 11,
  weight: 10,
  cost: { value: 10, currency: MoneyType.GOLD },
  skillDisadvantage: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The breastplate and shoulder protectors of this armor are made of leather that has been stiffened by being boiled in oil. The rest of the armor is made of softer and more flexible materials.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La cuirasse et les spalières de cette armure sont en cuir bouilli dans l'huile pour le durcir. Le reste de l'armure est composé de matériaux plus souples et plus flexibles.",
        ],
      },
    ],
  },
};
export const PADDED: ArmorCategory = {
  name: ArmorCategoryName.PADDED,
  armorType: ArmorType.LIGHT,
  armorClass: 11,
  weight: 8,
  cost: { value: 5, currency: MoneyType.GOLD },
  skillDisadvantage: [STEALTH_DISADVANTAGE],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Padded armor consists of quilted layers of cloth and batting.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une armure matelassée est faite de plusieurs couches de tissus rembourrées.",
        ],
      },
    ],
  },
};
export const PLATE: ArmorCategory = {
  name: ArmorCategoryName.PLATE,
  armorType: ArmorType.HEAVY,
  armorClass: 18,
  weight: 65,
  cost: { value: 1500, currency: MoneyType.GOLD },
  strengthRequirement: 15,
  skillDisadvantage: [STEALTH_DISADVANTAGE],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Plate consists of shaped, interlocking metal plates to cover the entire body. A suit of plate includes gauntlets, heavy leather boots, a visored helmet, and thick layers of padding underneath the armor. Buckles and straps distribute the weight over the body.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Le harnois, ou armure de plates, se compose de plaques de métal superposées qui couvrent l'ensemble du corps. I.:armure inclut des gantelets lourds, des bottes de cuir épais, un casque à visière et plusieurs épaisseurs de rembourrage sous l'armure. Des sangles permettent de répartir le poids sur tout le corps .",
        ],
      },
    ],
  },
};
export const RING_MAIL: ArmorCategory = {
  name: ArmorCategoryName.RING_MAIL,
  armorType: ArmorType.HEAVY,
  armorClass: 14,
  weight: 40,
  cost: { value: 30, currency: MoneyType.GOLD },
  skillDisadvantage: [STEALTH_DISADVANTAGE],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This armor is leather armor with heavy rings sewn into it. The rings help reinforce the armor against blows from swords and axes. Ring mail is inferior to chain mail, and it's usually worn only by those who can't afford better armor.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Il s'agit d'une armure de cuir sur laquelle sont cousus de lourds anneaux. Ces anneaux permettent de renforcer l'armure et d'offrir une protection contre les coups d'épées et de haches. Une broigne est moins efficace qu'une cotte de mailles et elle est généralement portée par ceux qui n'ont pas les moyens de s'offrir une meilleure armure.",
        ],
      },
    ],
  },
};
export const SCALE_MAIL: ArmorCategory = {
  name: ArmorCategoryName.SCALE_MAIL,
  armorType: ArmorType.MEDIUM,
  armorClass: 14,
  weight: 45,
  cost: { value: 50, currency: MoneyType.GOLD },
  skillDisadvantage: [STEALTH_DISADVANTAGE],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This armor consists of a coat and leggings (and perhaps a separate skirt) of leather covered with overlapping pieces of metal, much like the scales of a fish. The suit includes gauntlets.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Cette armure se compose d'une veste et d'un pantalon (et parfois d'une jupe séparée) de cuir recouverts de plaques de métal qui se superposent, un peu comme les écailles d'un poisson. Des gantelets viennent compléter l'ensemble.",
        ],
      },
    ],
  },
};
export const SPIKED_ARMOR: ArmorCategory = {
  name: ArmorCategoryName.SPIKED_ARMOR,
  armorType: ArmorType.MEDIUM,
  armorClass: 14,
  weight: 45,
  cost: { value: 75, currency: MoneyType.GOLD },
  skillDisadvantage: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Spiked armor is a rare type of medium armor made by dwarves. It consists of a leather coat and leggings covered with spikes that are usually made of metal.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "L'armure à pointes est un type rare d'armure intermédiaire fabriquée par les nains. Elle se compose d'une veste et d'un pantalon en cuir recouverts de pointes généralement en métal.",
        ],
      },
    ],
  },
};
export const SPLINT: ArmorCategory = {
  name: ArmorCategoryName.SPLINT,
  armorType: ArmorType.HEAVY,
  armorClass: 17,
  weight: 60,
  cost: { value: 200, currency: MoneyType.GOLD },
  strengthRequirement: 15,
  skillDisadvantage: [STEALTH_DISADVANTAGE],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This armor is made of narrow vertical strips of metal riveted to a backing of leather that is worn over cloth padding. Flexible chain mail protects the joints.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Cette armure est faite d'étroites plaques de métal rivetées à un support de cuir porté sur un vêtement rembourré. Les articulations sont protégées par des pièces de cotte de mailles plus souples.",
        ],
      },
    ],
  },
};
export const STUDDED_LEATHER: ArmorCategory = {
  name: ArmorCategoryName.STUDDED_LEATHER,
  armorType: ArmorType.LIGHT,
  armorClass: 12,
  weight: 13,
  cost: { value: 45, currency: MoneyType.GOLD },
  skillDisadvantage: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Made from tough but flexible leather, studded leather is reinforced with close-set rivets or spikes.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Cette armure est faite d'un cuir résistant mais souple, sur lequel sont fixés des rivets ou des pointes à intervalles réguliers.",
        ],
      },
    ],
  },
};
export const SHIELD: ArmorCategory = {
  name: ArmorCategoryName.SHIELD,
  armorType: ArmorType.SHIELDS,
  armorClass: 2,
  weight: 6,
  cost: { value: 10, currency: MoneyType.GOLD },
  skillDisadvantage: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Shields require the Utilize action to Don or Doff. You gain the Armor Class benefit of a Shield only if you have training with it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les boucliers nécessitent l'action Utiliser pour être Enfilés ou Retirés. Vous bénéficiez de la Classe d'Armure d'un bouclier uniquement si vous avez une formation avec celui-ci.",
        ],
      },
    ],
  },
};

export const ARMOR_CATEGORIES: ArmorCategory[] = [
  BREASTPLATE,
  CHAIN_MAIL,
  CHAIN_SHIRT,
  HALF_PLATE,
  HIDE,
  LEATHER,
  PADDED,
  PLATE,
  RING_MAIL,
  SCALE_MAIL,
  SPIKED_ARMOR,
  SPLINT,
  STUDDED_LEATHER,
  SHIELD,
];
