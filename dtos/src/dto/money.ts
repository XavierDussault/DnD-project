import { MoneyType } from "~dtos/enums/money-type";

export interface Money {
  value: number;
  currency: MoneyType;
}
