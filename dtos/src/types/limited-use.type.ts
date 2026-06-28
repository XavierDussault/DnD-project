import type { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { DiceRoll } from "./dice-roll.type";

export type RechargeAmount =
  | "all"
  | "half"
  | ((dice: DiceRoll, modifier: number) => number)
  | number;

export type RechargeCondition =
  | SlotRecharge
  | { die: DiceRoll; successOn: number[] };

export interface LimitedUse {
  amount: number | ((character: Character, equippedItems: Inventory["items"]) => number);
  recharge: RechargeCondition;
  rechargeAmount: RechargeAmount;
}
