import { MoneyType } from "~dtos/enums/money-type";

export type UpdateCurrencyRequest = Partial<Record<MoneyType, number>>;
