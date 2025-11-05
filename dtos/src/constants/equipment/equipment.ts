import DescriptionText from "~dtos/utils/DescriptionText";
import RuleReference from "~dtos/types/rule-reference";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import Money from "~dtos/dto/money";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { LimitedUse } from "~dtos/types/limited-use";
import { Ability } from "~dtos/enums/ability";
import { Skill } from "../skills";
import { DamageType } from "~dtos/enums/damage-type";
import ArmorCategory from "~dtos/types/armor-category";
import {
  WeaponCategory,
  WeaponGroup,
  WeaponProperty,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import { Damage } from "~dtos/dto/damage";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { SpellName } from "../spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";

export default interface Equipment extends DescriptionText, RuleReference {
  name: string;
  equipmentType: EquipmentType;
  weight: number;
  cost?: Money;
  rarity: Rarity;
  isContainer: boolean;
  isMagical: boolean;
  uses?: LimitedUse;
  stackingBonus?: { ability: Ability; score: number };
  setScore?: { ability: Ability; score: number };
  initiativeAdvantage?: boolean;
  spells?: { name: SpellName; cost: number }[];
  skillAdvantage?: Skill[];
  damageResistance: DamageType[];
  attackBonus?: number;
  damageBonus?: number;
  requireAttunement: {
    needsAttunement: boolean;
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  };
}
export interface Armor extends Equipment {
  image: string;
  armorCategory: ArmorCategory;
  skillDisadvantage: Skill[];
  damageVulnerability: DamageType[];
  armorClassBonus?: number;
  alwaysProficient: boolean;
  // TODO check for  languages
}

export interface Ring extends Equipment {
  damageResistance: DamageType[];
  // TODO check for more properties
}

export interface Scroll extends Equipment {
  level?: number;
}

export interface Weapon extends Equipment {
  group: WeaponGroup;
  weaponType: WeaponType;
  category: WeaponCategory;
  damage: Damage;
  properties: WeaponProperty[];
  reach?: number;
  range?: { min: number; max: number };
}

export interface Vehicle extends Equipment {
  cost: Money;
  speed?: number;
}

export interface WaterVehicle extends Vehicle {
  speed: number;
}

export interface Mount extends Equipment {
  speed: number;
  carryingCapacity: number;
}

export interface EquipmentPack extends Equipment {
  items: EquipmentPackItem[];
}

export interface EquipmentPackItem {
  equipmentName: EquipmentName | ToolName | WeaponGroup;
  quantity: number;
}
