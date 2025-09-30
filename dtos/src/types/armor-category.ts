import Money from "~dtos/dto/money";
import { ArmorType } from "~dtos/enums/armor-type";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { Skill } from "../constants/skills";

export default interface ArmorCategory {
  name: ArmorCategoryName;
  armorType: ArmorType;
  armorClass: number;
  weight?: number;
  cost: Money;
  strengthRequirement?: number;
  skillDisadvantage: Skill[];
}
