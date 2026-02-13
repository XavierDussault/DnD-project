import { Damage } from "~dtos/dto/damage";
import Money from "~dtos/dto/money";
import DescriptionText from "~dtos/utils/DescriptionText";
import { DamageType } from "../../enums/damage-type";
import {
  WeaponCategory,
  WeaponGroupName,
  WeaponProperty,
  WeaponType,
} from "../../enums/equipment/weapon-classification";
import { MoneyType } from "../../enums/money-type";

export interface WeaponGroup extends DescriptionText {
  name: WeaponGroupName;
  type: WeaponType;
  category: WeaponCategory;
  cost: Money;
  damage: Damage;
  weight: number;
  properties: WeaponProperty[];
  reach?: number;
  range?: { min: number; max: number };
}

const descriptionEn = (name: string) =>
  `Proficiency with a ${name} allows you to add your proficiency bonus to the attack roll for any attack you make with it.`;

const descriptionFr = (name: string) =>
  `La maîtrise d'${name}  vous permet d'ajouter votre bonus de maîtrise au jet d'attaque pour toute attaque que vous effectuez avec celui-ci.`;

export const BATTLEAXE: WeaponGroup = {
  name: WeaponGroupName.BATTLEAXE,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 10, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.SLASHING },
  weight: 4,
  properties: [WeaponProperty.VERSATILE],
  reach: 5,
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.BATTLEAXE)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une hache d'armes")] }],
  },
};
export const BLOWGUN: WeaponGroup = {
  name: WeaponGroupName.BLOWGUN,
  type: WeaponType.RANGED,
  category: WeaponCategory.MARTIAL,
  cost: { value: 10, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 1 }, type: DamageType.PIERCING },
  weight: 3,
  range: { min: 25, max: 100 },
  properties: [WeaponProperty.AMMUNITION, WeaponProperty.LOADING],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.BLOWGUN)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une sarbacane")] }],
  },
};
export const CLUB: WeaponGroup = {
  name: WeaponGroupName.CLUB,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 1, currency: MoneyType.SILVER },
  damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.BLUDGEONING },
  weight: 2,
  reach: 5,
  properties: [WeaponProperty.LIGHT],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.CLUB)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("un gourdin")] }] },
};
export const DAGGER: WeaponGroup = {
  name: WeaponGroupName.DAGGER,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 2, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.PIERCING },
  weight: 1,
  reach: 5,
  properties: [
    WeaponProperty.FINESSE,
    WeaponProperty.LIGHT,
    WeaponProperty.THROWN,
  ],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.DAGGER)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("une dague")] }] },
};
export const DART: WeaponGroup = {
  name: WeaponGroupName.DART,
  type: WeaponType.RANGED,
  category: WeaponCategory.SIMPLE,
  cost: { value: 5, currency: MoneyType.COPPER },
  damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.PIERCING },
  weight: 0.25,
  range: { min: 20, max: 60 },
  properties: [WeaponProperty.FINESSE, WeaponProperty.THROWN],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.DART)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une fléchette")] }],
  },
};
export const FLAIL: WeaponGroup = {
  name: WeaponGroupName.FLAIL,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 10, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.BLUDGEONING },
  weight: 2,
  reach: 5,
  properties: [],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.FLAIL)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("un fléau")] }] },
};
export const GLAIVE: WeaponGroup = {
  name: WeaponGroupName.GLAIVE,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 20, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.SLASHING },
  weight: 6,
  reach: 10,
  properties: [
    WeaponProperty.HEAVY,
    WeaponProperty.REACH,
    WeaponProperty.TWO_HANDED,
  ],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.GLAIVE)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("une coutille")] }] },
};
export const GREATAXE: WeaponGroup = {
  name: WeaponGroupName.GREATAXE,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 30, currency: MoneyType.GOLD },
  damage: {
    value: { amount: 1, dieValue: 12 },
    type: DamageType.SLASHING,
  },
  weight: 7,
  reach: 5,
  properties: [WeaponProperty.HEAVY, WeaponProperty.TWO_HANDED],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.GREATAXE)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une hache à deux mains")] }],
  },
};
export const GREATCLUB: WeaponGroup = {
  name: WeaponGroupName.GREATCLUB,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 2, currency: MoneyType.SILVER },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.BLUDGEONING },
  weight: 10,
  reach: 5,
  properties: [WeaponProperty.TWO_HANDED],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.GREATCLUB)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("une massue")] }] },
};
export const GREATSWORD: WeaponGroup = {
  name: WeaponGroupName.GREATSWORD,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 50, currency: MoneyType.GOLD },
  damage: { value: { amount: 2, dieValue: 6 }, type: DamageType.SLASHING },
  weight: 6,
  reach: 5,
  properties: [WeaponProperty.HEAVY, WeaponProperty.TWO_HANDED],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.GREATSWORD)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une épée à deux mains")] }],
  },
};
export const HALBERD: WeaponGroup = {
  name: WeaponGroupName.HALBERD,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 20, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.SLASHING },
  weight: 6,
  reach: 10,
  properties: [
    WeaponProperty.HEAVY,
    WeaponProperty.REACH,
    WeaponProperty.TWO_HANDED,
  ],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.HALBERD)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une hallebarde")] }],
  },
};
export const HANDAXE: WeaponGroup = {
  name: WeaponGroupName.HANDAXE,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 5, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.SLASHING },
  weight: 2,
  reach: 5,
  range: { min: 20, max: 60 },
  properties: [WeaponProperty.LIGHT, WeaponProperty.THROWN],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.HANDAXE)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une hachette")] }],
  },
};
export const JAVELIN: WeaponGroup = {
  name: WeaponGroupName.JAVELIN,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 5, currency: MoneyType.SILVER },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
  weight: 2,
  reach: 5,
  range: { min: 30, max: 120 },
  properties: [WeaponProperty.THROWN],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.JAVELIN)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("un javelot")] }] },
};
export const LANCE: WeaponGroup = {
  name: WeaponGroupName.LANCE,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 10, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 12 }, type: DamageType.PIERCING },
  weight: 6,
  reach: 10,
  properties: [WeaponProperty.REACH, WeaponProperty.SPECIAL],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.LANCE)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une lance d'arçon")] }],
  },
};
export const LIGHT_HAMMER: WeaponGroup = {
  name: WeaponGroupName.LIGHT_HAMMER,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 2, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.BLUDGEONING },
  weight: 2,
  reach: 5,
  range: { min: 20, max: 60 },
  properties: [WeaponProperty.LIGHT, WeaponProperty.THROWN],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.LIGHT_HAMMER)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("un marteau léger")] }],
  },
};
export const LONGSWORD: WeaponGroup = {
  name: WeaponGroupName.LONGSWORD,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 15, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.SLASHING },
  weight: 3,
  reach: 5,
  properties: [WeaponProperty.VERSATILE],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.LONGSWORD)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une épée longue")] }],
  },
};
export const MACE: WeaponGroup = {
  name: WeaponGroupName.MACE,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 5, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.BLUDGEONING },
  weight: 4,
  reach: 5,
  properties: [],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.MACE)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("une masse")] }] },
};
export const MAUL: WeaponGroup = {
  name: WeaponGroupName.MAUL,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 10, currency: MoneyType.GOLD },
  damage: { value: { amount: 2, dieValue: 6 }, type: DamageType.BLUDGEONING },
  weight: 10,
  reach: 5,
  properties: [WeaponProperty.HEAVY, WeaponProperty.TWO_HANDED],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.MAUL)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("un maillet")] }] },
};
export const MORNINGSTAR: WeaponGroup = {
  name: WeaponGroupName.MORNINGSTAR,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 15, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
  weight: 4,
  reach: 5,
  properties: [],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.MORNINGSTAR)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une morgerstern")] }],
  },
};
export const PIKE: WeaponGroup = {
  name: WeaponGroupName.PIKE,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 5, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.PIERCING },
  weight: 18,
  reach: 10,
  properties: [
    WeaponProperty.HEAVY,
    WeaponProperty.REACH,
    WeaponProperty.TWO_HANDED,
  ],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.PIKE)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("une pique")] }] },
};
export const QUARTERSTAFF: WeaponGroup = {
  name: WeaponGroupName.QUARTERSTAFF,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 2, currency: MoneyType.SILVER },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.BLUDGEONING },
  weight: 4,
  reach: 5,
  properties: [WeaponProperty.VERSATILE],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.QUARTERSTAFF)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("un bâton")] }] },
};
export const SCIMITAR: WeaponGroup = {
  name: WeaponGroupName.SCIMITAR,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 25, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.SLASHING },
  weight: 3,
  reach: 5,
  properties: [WeaponProperty.FINESSE, WeaponProperty.LIGHT],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.SCIMITAR)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("un cimeterre")] }],
  },
};
export const SHORTSWORD: WeaponGroup = {
  name: WeaponGroupName.SHORTSWORD,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 10, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
  weight: 2,
  reach: 5,
  properties: [WeaponProperty.FINESSE, WeaponProperty.LIGHT],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.SHORTSWORD)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une épée courte")] }],
  },
};
export const SICKLE: WeaponGroup = {
  name: WeaponGroupName.SICKLE,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 1, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.SLASHING },
  weight: 2,
  reach: 5,
  properties: [WeaponProperty.LIGHT],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.SICKLE)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("une serpe")] }] },
};
export const SPEAR: WeaponGroup = {
  name: WeaponGroupName.SPEAR,
  type: WeaponType.MELEE,
  category: WeaponCategory.SIMPLE,
  cost: { value: 1, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
  weight: 3,
  reach: 5,
  range: { min: 20, max: 60 },
  properties: [WeaponProperty.THROWN, WeaponProperty.VERSATILE],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.SPEAR)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("une lance")] }] },
};
export const TRIDENT: WeaponGroup = {
  name: WeaponGroupName.TRIDENT,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 5, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
  weight: 4,
  reach: 5,
  properties: [WeaponProperty.VERSATILE, WeaponProperty.THROWN],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.TRIDENT)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("un trident")] }] },
};
export const WAR_PICK: WeaponGroup = {
  name: WeaponGroupName.WAR_PICK,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 5, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
  weight: 2,
  reach: 5,
  properties: [],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.WAR_PICK)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("un pic de guerre")] }],
  },
};
export const WARHAMMER: WeaponGroup = {
  name: WeaponGroupName.WARHAMMER,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 15, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.BLUDGEONING },
  weight: 2,
  reach: 5,
  properties: [WeaponProperty.VERSATILE],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.WARHAMMER)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("un marteau de guerre")] }],
  },
};
export const WHIP: WeaponGroup = {
  name: WeaponGroupName.WHIP,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 2, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.SLASHING },
  weight: 3,
  reach: 10,
  properties: [WeaponProperty.FINESSE, WeaponProperty.REACH],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.WHIP)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("un fouet")] }] },
};
export const LONGBOW: WeaponGroup = {
  name: WeaponGroupName.LONGBOW,
  type: WeaponType.RANGED,
  category: WeaponCategory.MARTIAL,
  cost: { value: 50, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
  weight: 2,
  range: { min: 150, max: 600 },
  properties: [WeaponProperty.AMMUNITION, WeaponProperty.RANGE],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.LONGBOW)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("un arc long")] }],
  },
};
export const RAPIER: WeaponGroup = {
  name: WeaponGroupName.RAPIER,
  type: WeaponType.MELEE,
  category: WeaponCategory.MARTIAL,
  cost: { value: 25, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
  weight: 2,
  reach: 5,
  properties: [WeaponProperty.FINESSE],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.RAPIER)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("un rapière")] }] },
};
export const SHORTBOW: WeaponGroup = {
  name: WeaponGroupName.SHORTBOW,
  type: WeaponType.RANGED,
  category: WeaponCategory.SIMPLE,
  cost: { value: 25, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
  weight: 2,
  range: { min: 80, max: 320 },
  properties: [
    WeaponProperty.AMMUNITION,
    WeaponProperty.RANGE,
    WeaponProperty.TWO_HANDED,
  ],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.SHORTBOW)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("un arc court")] }],
  },
};
export const SLING: WeaponGroup = {
  name: WeaponGroupName.SLING,
  type: WeaponType.RANGED,
  category: WeaponCategory.SIMPLE,
  cost: { value: 1, currency: MoneyType.SILVER },
  damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.BLUDGEONING },
  weight: 0,
  range: { min: 30, max: 120 },
  properties: [WeaponProperty.AMMUNITION],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.SLING)] }],
  },
  descriptionFr: { paragraphs: [{ content: [descriptionFr("une fronde")] }] },
};
export const LIGHT_CROSSBOW: WeaponGroup = {
  name: WeaponGroupName.LIGHT_CROSSBOW,
  type: WeaponType.RANGED,
  category: WeaponCategory.SIMPLE,
  cost: { value: 25, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
  weight: 5,
  range: { min: 80, max: 320 },
  properties: [
    WeaponProperty.AMMUNITION,
    WeaponProperty.LOADING,
    WeaponProperty.TWO_HANDED,
  ],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.LIGHT_CROSSBOW)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une arbalète légère")] }],
  },
};
export const HAND_CROSSBOW: WeaponGroup = {
  name: WeaponGroupName.HAND_CROSSBOW,
  type: WeaponType.RANGED,
  category: WeaponCategory.MARTIAL,
  cost: { value: 75, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
  weight: 3,
  range: { min: 30, max: 120 },
  properties: [
    WeaponProperty.AMMUNITION,
    WeaponProperty.LOADING,
    WeaponProperty.LIGHT,
  ],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.HAND_CROSSBOW)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une arbalète de poing")] }],
  },
};
export const HEAVY_CROSSBOW: WeaponGroup = {
  name: WeaponGroupName.HEAVY_CROSSBOW,
  type: WeaponType.RANGED,
  category: WeaponCategory.MARTIAL,
  cost: { value: 50, currency: MoneyType.GOLD },
  damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.PIERCING },
  weight: 18,
  range: { min: 100, max: 400 },
  properties: [
    WeaponProperty.AMMUNITION,
    WeaponProperty.LOADING,
    WeaponProperty.TWO_HANDED,
    WeaponProperty.HEAVY,
  ],
  descriptionEn: {
    paragraphs: [{ content: [descriptionEn(WeaponGroupName.HEAVY_CROSSBOW)] }],
  },
  descriptionFr: {
    paragraphs: [{ content: [descriptionFr("une arbalète lourde")] }],
  },
};
export const NET: WeaponGroup = {
  name: WeaponGroupName.NET,
  type: WeaponType.RANGED,
  category: WeaponCategory.MARTIAL,
  cost: { value: 1, currency: MoneyType.GOLD },
  damage: { value: { amount: 0, dieValue: 0 }, type: DamageType.NONE },
  weight: 3,
  range: { min: 5, max: 15 },
  properties: [WeaponProperty.SPECIAL, WeaponProperty.THROWN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          descriptionEn(WeaponGroupName.NET),
          "A Large or smaller creature hit by a net is restrained until it is freed. A net has no effect on creatures that are formless, or creatures that are Huge or larger. A creature can use its action to make a DC 10 Strength check, freeing itself or another creature within its reach on a success. Dealing 5 slashing damage to the net (AC 10) also frees the creature without harming it, ending the effect and destroying the net.",
          "When you use an action, bonus action, or reaction to attack with a net, you can make only one attack regardless of the number of attacks you can normally make.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          descriptionFr("un filet"),
          "Une créature de grande taille ou plus petite touchée par un filet est entravée jusqu'à ce qu'elle soit libérée. Un filet n'a aucun effet sur les créatures informe, ou les créatures qui sont énormes ou plus grandes. Une créature peut utiliser son action pour effectuer un test de Force DC 10, se libérant elle-même ou une autre créature à portée en cas de succès. Infliger 5 points de dégâts tranchants au filet (CA 10) libère également la créature sans lui faire de mal, mettant fin à l'effet et détruisant le filet.",
          "Lorsque vous utilisez une action, une action bonus ou une réaction pour attaquer avec un filet, vous ne pouvez effectuer qu'une seule attaque, quel que soit le nombre d'attaques que vous pouvez normalement faire.",
        ],
      },
    ],
  },
};

export const WEAPON_GROUPS: WeaponGroup[] = [
  BATTLEAXE,
  BLOWGUN,
  CLUB,
  DAGGER,
  DART,
  FLAIL,
  GLAIVE,
  GREATAXE,
  GREATCLUB,
  GREATSWORD,
  HALBERD,
  HANDAXE,
  JAVELIN,
  LANCE,
  LIGHT_HAMMER,
  LONGSWORD,
  MACE,
  MAUL,
  MORNINGSTAR,
  PIKE,
  QUARTERSTAFF,
  SCIMITAR,
  SHORTSWORD,
  SICKLE,
  SPEAR,
  TRIDENT,
  WAR_PICK,
  WARHAMMER,
  WHIP,
  LONGBOW,
  RAPIER,
  SHORTBOW,
  SLING,
  LIGHT_CROSSBOW,
  HAND_CROSSBOW,
  HEAVY_CROSSBOW,
  NET,
];
