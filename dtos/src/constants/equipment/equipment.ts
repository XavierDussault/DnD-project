import { Character } from "~dtos/dto/character-dto";
import Money from "~dtos/dto/money";
import { Ability } from "~dtos/enums/ability";
import { BuffName } from "~dtos/enums/buff-name";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { WeaponGroupName, WeaponProperty } from "~dtos/enums/equipment/weapon-classification";
import { Language } from "~dtos/enums/languages/languages";
import ArmorCategory from "~dtos/constants/equipment/armor-category";
import { LimitedUse } from "~dtos/types/limited-use";
import RuleReference from "~dtos/types/rule-reference";
import DescriptionText from "~dtos/utils/DescriptionText";
import { Skill } from "../skills";
import { SpellName } from "../spells/basic-rules-2014/spell-name";
import { WeaponGroup } from "./weapon-group";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";

export default interface Equipment extends DescriptionText, RuleReference {
  name: EquipmentName | ArmorCategoryName | WeaponGroupName | ToolName;
  equipmentType: EquipmentType;
  image:string;
  weight: number;
  cost?: Money;
  rarity: Rarity;
  isContainer: boolean;
  isMagical: boolean;
  canStack: boolean;
  buff?: BuffName;
  uses?: LimitedUse;
  stackingBonus?: { ability: Ability; score: number };
  setScore?: { ability: Ability; score: number };
  initiativeAdvantage?: boolean;
  spells?: {
    name: SpellName;
    cost: number;
    maxLevel?: number;
    targetLevel?: number;
  }[];
  skillAdvantage?: Skill[];
  skillDisadvantage?: Skill[];
  spellSavingThrowAdvantage?: boolean;
  damageResistance?: DamageType[];
  damageImmunity?: DamageType[];
  damageVulnerability?: DamageType[];
  conditionAdvantage?: Condition[];
  conditionImmunity?: Condition[];
  attackBonus?: number;
  damageBonus?: number;
  spellSaveDCBonus?: number;
  spellAttackBonus?: number;
  savingThrowBonus?: number;
  abilitiesBonus?: { ability: Ability; bonus: number }[];
  armorClassBonus?: number;
  unarmoredArmorClass?: number;
  proficiencyBonus?: number;
  languages?: Language[];
  requireAttunement: {
    needsAttunement: boolean;
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  };
  darkvision?: number;
}
export interface Armor extends Equipment {
  armorCategory: ArmorCategory;
  alwaysProficient: boolean;
}

export interface Scroll extends Equipment {
  level?: number;
}

export interface Weapon extends Equipment {
  weaponGroup: WeaponGroup;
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
  equipmentName: EquipmentName | ToolName | WeaponGroupName;
  quantity: number;
}
