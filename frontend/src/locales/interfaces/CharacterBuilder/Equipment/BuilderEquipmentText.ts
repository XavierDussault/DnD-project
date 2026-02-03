import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import MoneyTypeText from "../../Character/MoneyTypeShortText";

export default interface BuilderEquipmentText {
  title:string;
  startingEquipment:{tabTitle:string};
  currentInventory:{tabTitle:string, totalWeight:string, emptyInventory:string};
  otherPossessions:{tabTitle:string,personalPossessions:{sectionTitle:string, edit:string}};
  addItems:{tabTitle:string};
  currency:{tabTitle:string, totalInGPShort:string,totalInGPLong:string, currencyShort: MoneyTypeText, currencyLong: MoneyTypeText};
  explanations: ExplanationSectionText[];
}
