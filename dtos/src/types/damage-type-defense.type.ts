import { DamageType } from "~dtos/enums/damage-type";

export default interface DamageTypeDefense {
  type: DamageType;
  fr?: string;
  en?: string;
}
