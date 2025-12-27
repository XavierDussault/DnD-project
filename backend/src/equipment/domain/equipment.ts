import { Character } from 'src/character/domain/character';
import { Skill } from '~dtos/constants/skills';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import Money from '~dtos/dto/money';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { Language } from '~dtos/enums/languages/languages';
import { LimitedUse } from '~dtos/types/limited-use';
import RuleReference from '~dtos/types/rule-reference';
import DescriptionText from '~dtos/utils/DescriptionText';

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
  spells?: {
    name: SpellName;
    cost: number;
    maxLevel?: number;
    targetLevel?: number;
  }[];
  skillAdvantage?: Skill[];
  spellSavingThrowAdvantage?: boolean;
  damageResistance: DamageType[];
  damageImmunity: DamageType[];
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
