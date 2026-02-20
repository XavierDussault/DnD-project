import type { Character } from "~dtos/dto/character-dto";
import { DiceRoll } from "./dice-roll";
import { SlotRecharge } from "~dtos/enums/slot-recharge";

export type RechargeAmount =
  | "all"
  | "half"
  | ((dice: DiceRoll, modifier: number) => number)
  | number;

export type RechargeCondition =
  | SlotRecharge
  | { die: DiceRoll; successOn: number[] };

export interface LimitedUse {
  amount: number | ((character: Character) => number);
  recharge: RechargeCondition;
  rechargeAmount: RechargeAmount;
}
