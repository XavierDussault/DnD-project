import ActionText from "../../ActionText";
import MoneyTypeText from "../../Character/MoneyTypeShortText";

export default interface CurrencySectionText {
  tabTitle: string;
  totalInGPShort: string;
  totalInGPLong: string;
  currencyShort: MoneyTypeText;
  currencyLong: MoneyTypeText;
  currencyUpdated: string;
  adjustCoins: string;
  actions: ActionText;
}
