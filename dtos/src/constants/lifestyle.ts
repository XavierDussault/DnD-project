import { Money } from "~dtos/dto/money";
import { LifestyleName } from "~dtos/enums/lifestyle-name";
import { MoneyType } from "~dtos/enums/money-type";

export interface Lifestyle {
  name: LifestyleName;
  cost: Money;
}

export const LIFESTYLES: Lifestyle[] = [
  {
    name: LifestyleName.WRETCHED,
    cost: { value: 0, currency: MoneyType.COPPER },
  },
  {
    name: LifestyleName.SQUALID,
    cost: { value: 1, currency: MoneyType.SILVER },
  },
  {
    name: LifestyleName.POOR,
    cost: { value: 2, currency: MoneyType.SILVER },
  },
  {
    name: LifestyleName.MODEST,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    name: LifestyleName.CONFORTABLE,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    name: LifestyleName.WEALTHY,
    cost: { value: 4, currency: MoneyType.GOLD },
  },
  {
    name: LifestyleName.ARISTOCRATIC,
    cost: { value: 10, currency: MoneyType.GOLD },
  },
];
