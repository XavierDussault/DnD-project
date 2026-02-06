import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import MoneyTypeText from "../../Character/MoneyTypeShortText";
import ModalPreviewText from "../../Modals/ModalPreviewText";
import EquipmentCardText from "./EquipmentCardText";

export default interface BuilderEquipmentText {
  title: string;
  startingEquipment: { tabTitle: string };
  currentInventory: {
    tabTitle: string;
    totalWeight: string;
    emptyInventory: string;
    equipmentCard: EquipmentCardText;
  };
  otherPossessions: {
    tabTitle: string;
    personalPossessions: { sectionTitle: string } & ModalPreviewText;
    buttons: { cancelButton: string; confirmButton: string };
    textAreaPlaceHolder: (value: string) => string;
  };
  addItems: { tabTitle: string; equipmentCard: EquipmentCardText,loadMore:string;
 };
  currency: {
    tabTitle: string;
    totalInGPShort: string;
    totalInGPLong: string;
    currencyShort: MoneyTypeText;
    currencyLong: MoneyTypeText;
  };
  explanations: ExplanationSectionText[];
}
