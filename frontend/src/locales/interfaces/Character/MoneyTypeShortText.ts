import { MoneyType } from "~dtos/enums/money-type";

type MoneyTypeText = {
  [key in MoneyType]: string;
};

export default MoneyTypeText;
