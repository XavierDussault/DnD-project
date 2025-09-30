import { STEALTH } from '~dtos/constants/skills';
import { ArmorType } from '~dtos/enums/armor-type';
import { ArmorCategoryName } from '~dtos/enums/equipment/armor-category-name';
import { MoneyType } from '~dtos/enums/money-type';
import ArmorCategory from '~dtos/types/armor-category';

export const BREASTPLATE: ArmorCategory = {
  name: ArmorCategoryName.BREASTPLATE,
  armorType: ArmorType.MEDIUM,
  armorClass: 14,
  weight: 20,
  cost: { value: 400, currency: MoneyType.GOLD },
  skillDisadvantage: [],
};

export const CHAIN_MAIL: ArmorCategory = {
  name: ArmorCategoryName.CHAIN_MAIL,
  armorType: ArmorType.HEAVY,
  armorClass: 16,
  weight: 55,
  cost: { value: 75, currency: MoneyType.GOLD },
  strengthRequirement: 13,
  skillDisadvantage: [STEALTH],
};
export const CHAIN_SHIRT: ArmorCategory = {
  name: ArmorCategoryName.CHAIN_SHIRT,
  armorType: ArmorType.MEDIUM,
  armorClass: 13,
  weight: 20,
  cost: { value: 50, currency: MoneyType.GOLD },
  skillDisadvantage: [],
};
export const HALF_PLATE: ArmorCategory = {
  name: ArmorCategoryName.HALF_PLATE,
  armorType: ArmorType.MEDIUM,
  armorClass: 15,
  weight: 40,
  cost: { value: 750, currency: MoneyType.GOLD },
  skillDisadvantage: [STEALTH],
};
export const HIDE: ArmorCategory = {
  name: ArmorCategoryName.HIDE,
  armorType: ArmorType.MEDIUM,
  armorClass: 12,
  weight: 12,
  cost: { value: 10, currency: MoneyType.GOLD },
  skillDisadvantage: [],
};
export const LEATHER: ArmorCategory = {
  name: ArmorCategoryName.LEATHER,
  armorType: ArmorType.LIGHT,
  armorClass: 11,
  weight: 10,
  cost: { value: 10, currency: MoneyType.GOLD },
  skillDisadvantage: [],
};
export const PADDED: ArmorCategory = {
  name: ArmorCategoryName.PADDED,
  armorType: ArmorType.LIGHT,
  armorClass: 11,
  weight: 8,
  cost: { value: 5, currency: MoneyType.GOLD },
  skillDisadvantage: [STEALTH],
};
export const PLATE: ArmorCategory = {
  name: ArmorCategoryName.PLATE,
  armorType: ArmorType.HEAVY,
  armorClass: 18,
  weight: 65,
  cost: { value: 1500, currency: MoneyType.GOLD },
  strengthRequirement: 15,
  skillDisadvantage: [STEALTH],
};
export const RING_MAIL: ArmorCategory = {
  name: ArmorCategoryName.RING_MAIL,
  armorType: ArmorType.HEAVY,
  armorClass: 14,
  weight: 40,
  cost: { value: 30, currency: MoneyType.GOLD },
  skillDisadvantage: [STEALTH],
};
export const SCALE_MAIL: ArmorCategory = {
  name: ArmorCategoryName.SCALE_MAIL,
  armorType: ArmorType.MEDIUM,
  armorClass: 14,
  weight: 45,
  cost: { value: 50, currency: MoneyType.GOLD },
  skillDisadvantage: [STEALTH],
};
export const SPIKED_ARMOR: ArmorCategory = {
  name: ArmorCategoryName.SPIKED_ARMOR,
  armorType: ArmorType.MEDIUM,
  armorClass: 14,
  weight: 45,
  cost: { value: 75, currency: MoneyType.GOLD },
  skillDisadvantage: [],
};
export const SPLINT: ArmorCategory = {
  name: ArmorCategoryName.SPLINT,
  armorType: ArmorType.HEAVY,
  armorClass: 17,
  weight: 60,
  cost: { value: 200, currency: MoneyType.GOLD },
  strengthRequirement: 15,
  skillDisadvantage: [STEALTH],
};
export const STUDDED_LEATHER: ArmorCategory = {
  name: ArmorCategoryName.STUDDED_LEATHER,
  armorType: ArmorType.LIGHT,
  armorClass: 12,
  weight: 13,
  cost: { value: 45, currency: MoneyType.GOLD },
  skillDisadvantage: [],
};
export const SHIELD: ArmorCategory = {
  name: ArmorCategoryName.SHIELD,
  armorType: ArmorType.SHIELDS,
  armorClass: 2,
  weight: 6,
  cost: { value: 10, currency: MoneyType.GOLD },
  skillDisadvantage: [],
};
