import Money from '~dtos/dto/money';
import { Ability } from '~dtos/enums/ability';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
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
  requireAttunement: boolean;
}
