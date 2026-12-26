import { Character } from "~dtos/dto/character-dto";
import Money from "~dtos/dto/money";
import { Ability } from "~dtos/enums/ability";
import { BuffName } from "~dtos/enums/buff-name";
import { Condition } from "~dtos/enums/conditions";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import {
  WeaponGroupName,
  WeaponProperty,
} from "~dtos/enums/equipment/weapon-classification";
import { Language } from "~dtos/enums/languages/languages";
import ArmorCategory from "~dtos/types/armor-category.type";
import ConditionAdvantage from "~dtos/types/condition-advantage.type";
import DamageTypeDefense from "~dtos/types/damage-type-defense.type";
import { LimitedUse } from "~dtos/types/limited-use.type";
import RuleReference from "~dtos/types/rule-reference.type";
import { Sighted } from "~dtos/types/sighted.type";
import SkillAdvantage from "~dtos/types/skill-advantage.type";
import { SpeedModifier } from "~dtos/types/speed-modifier.type";
import { SpellDuration } from "~dtos/types/spell.type";
import { WeaponGroup } from "~dtos/types/weapon-group.type";
import DescriptionText from "~dtos/utils/DescriptionText";
import { SpellName } from "../spells/basic-rules-2014/spell-name";

export type AllEquipmentNames =
  | EquipmentName
  | ArmorCategoryName
  | WeaponGroupName
  | ToolName;

export interface EquipmentEffects extends SpeedModifier, Sighted {
  uses?: LimitedUse;
  stackingBonus?: { ability: Ability; score: number };
  setScore?: { ability: Ability; score: number };
  initiativeAdvantage?: boolean;
  spells?: {
    name: SpellName;
    cost: number;
    maxLevel?: number;
    targetLevel?: number;
    useSpellcastingModifier?: boolean;
    toHitBonus?: number;
    dc?: number;
    castingTime?: SpellDuration;
  }[];
  skillAdvantage?: SkillAdvantage[];
  spellSavingThrowAdvantage?: boolean;
  spellAndMagicAdvantage?: boolean;
  damageResistance?: DamageTypeDefense[];
  damageImmunity?: DamageTypeDefense[];
  damageVulnerability?: DamageTypeDefense[];
  conditionAdvantage?: ConditionAdvantage[];
  conditionImmunity?: Condition[];
  diseaseImmunity?: boolean;
  attackBonus?: number;
  damageBonus?: number;
  weaponDamageBonus?: { weapons: WeaponGroupName[]; bonus: number };
  weaponProficiencies?: WeaponGroupName[];
  spellSaveDCBonus?: number;
  spellAttackBonus?: number;
  savingThrowBonus?: number;
  abilitiesBonus?: { ability: Ability; bonus: number }[];
  armorClassBonus?: number;
  armorClassBonusWithoutArmorOrShield?: number;
  unarmoredArmorClass?: number;
  proficiencyBonus?: number;
  languages?: Language[];
}

export default interface Equipment
  extends DescriptionText,
    RuleReference,
    EquipmentEffects {
  name: AllEquipmentNames;
  equipmentType: EquipmentType;
  image: string;
  weight: number;
  cost?: Money;
  rarity: Rarity;
  isContainer: boolean;
  capacity?: number;
  isMagical: boolean;
  canStack: boolean;
  buff?: BuffName;
  skillDisadvantage?: SkillAdvantage[];
  requireAttunement: {
    needsAttunement: boolean;
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
    effectsWithoutAttunement?: (keyof EquipmentEffects)[];
  };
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

export interface Mount extends Equipment {
  speed: number;
}

export interface EquipmentPack extends Equipment {
  items: EquipmentPackItem[];
}

export interface EquipmentPackItem {
  equipmentName: EquipmentName | ToolName | WeaponGroupName;
  quantity: number;
}

export const meetsSpellCastingAtunementCondition = {
  en: "requires attunement by a Spellcaster",
  fr: "harmonisation requise avec un lanceur de sorts",
  condition: (character: Character) => character.spells.length > 0,
};
