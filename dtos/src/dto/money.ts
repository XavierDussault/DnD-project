import { MoneyType } from "~dtos/enums/money-type";

export default interface Money {
  value: number;
  currency: MoneyType;
}
