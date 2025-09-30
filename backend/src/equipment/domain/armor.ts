import ArmorCategory from '~dtos/types/armor-category';
import Equipment from './equipment';
import { Skill } from '~dtos/constants/skills';
import { DamageType } from '~dtos/enums/damage-type';

export default interface Armor extends Equipment {
  image: string;
  armorCategory: ArmorCategory;
  skillDisadvantage: Skill[];
  damageResistance: DamageType[];
  damageVulnerability: DamageType[];
  armorClassBonus?: number;
  alwaysProficient: boolean;
  // TODO check for spells, languages
}
