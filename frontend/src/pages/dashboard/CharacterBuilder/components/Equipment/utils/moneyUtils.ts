import Money from "~dtos/dto/money";
import { MoneyType } from "~dtos/enums/money-type";

const GOLD_CONVERSION_RATES: Record<MoneyType, number> = {
  [MoneyType.COPPER]: 1 / 100,
  [MoneyType.SILVER]: 1 / 10,
  [MoneyType.ELECTRUM]: 1 / 2,
  [MoneyType.GOLD]: 1,
  [MoneyType.PLATINUM]: 10,
};

export function getTotalInGoldPieces(currency?: Record<MoneyType, number>) {
  if (!currency) {
    return 0;
  }

  const total = Object.values(MoneyType).reduce((sum, type) => {
    const value = currency[type] ?? 0;
    return sum + convertToGoldPieces({ currency: type, value });
  }, 0);

  return Math.floor(total);
}

export function convertToGoldPieces(money?: Money): number {
  if (!money) {
    return 0;
  }

  return money.value * GOLD_CONVERSION_RATES[money.currency];
}
