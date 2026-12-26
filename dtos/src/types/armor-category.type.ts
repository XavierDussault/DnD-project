import Money from "~dtos/dto/money";
import { ArmorType } from "~dtos/enums/armor-type";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { SkillName } from "~dtos/enums/skill-name";
import DescriptionText from "~dtos/utils/DescriptionText";

export default interface ArmorCategory extends DescriptionText {
  name: ArmorCategoryName;
  armorType: ArmorType;
  armorClass: number;
  weight: number;
  cost: Money;
  strengthRequirement?: number;
  skillDisadvantage: {name: SkillName, en?: string, fr?: string}[];
}
