import { DamageQualifier } from "~dtos/enums/damage-qualifier";
import { DefenseCategory } from "~dtos/enums/defense-category";

export interface AddDefenseRequest {
  category: DefenseCategory;
  key: string;
  qualifier?: DamageQualifier;
}
