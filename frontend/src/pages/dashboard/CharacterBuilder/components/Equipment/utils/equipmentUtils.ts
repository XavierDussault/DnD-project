import Equipment from "~dtos/constants/equipment/equipment";
import { MoneyType } from "~dtos/enums/money-type";

export function getTotalInGoldPieces(currency?: Record<MoneyType, number>) {
  if (!currency) {
    return 0;
  }

  const cp = currency[MoneyType.COPPER] ?? 0;
  const sp = currency[MoneyType.SILVER] ?? 0;
  const ep = currency[MoneyType.ELECTRUM] ?? 0;
  const gp = currency[MoneyType.GOLD] ?? 0;
  const pp = currency[MoneyType.PLATINUM] ?? 0;

  return Math.floor(gp + (cp / 100) + (sp / 10) + (ep / 2) + (pp * 10));
}

export function getTotalWeight(items: { equipment: Equipment; quantity: number }[]){
  return items.reduce((totalWeight, item) => totalWeight + item.equipment.weight * item.quantity, 0);
}
