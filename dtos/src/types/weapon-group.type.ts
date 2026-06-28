import { Damage } from "~dtos/dto/damage";
import Money from "~dtos/dto/money";
import { WeaponCategory, WeaponGroupName, WeaponProperty, WeaponType } from "~dtos/enums/equipment/weapon-classification";
import DescriptionText from "~dtos/utils/DescriptionText";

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
