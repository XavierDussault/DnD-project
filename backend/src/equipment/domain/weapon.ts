import {
  WeaponCategory,
  WeaponGroup,
  WeaponProperty,
  WeaponType,
} from '~dtos/enums/equipment/weapon-classification';
import Equipment from './equipment';
import { Damage } from '~dtos/dto/damage';

export default interface Weapon extends Equipment {
  group: WeaponGroup;
  weaponType: WeaponType;
  category: WeaponCategory;
  damage: Damage;
  properties: WeaponProperty[];
  reach?: number;
  range?: { min: number; max: number };
}
