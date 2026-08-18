import { DamageType } from "~dtos/enums/damage-type";

export interface Damage {
  value: { amount: number; dieValue: number } | number;
  type: DamageType;
}
