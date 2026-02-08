import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import CharacterClassText from "../../Character/CharacterClassText";
import MoneyTypeText from "../../Character/MoneyTypeShortText";
import ModalPreviewText from "../../Modals/ModalPreviewText";
import EquipmentCardText from "./EquipmentCardText";

export default interface BuilderEquipmentText {
  title: string;
  startingEquipment: {
    tabTitle: string;
    choose: string;
    equipment: string;
    or: string;
    gold: string;
    equipmentSection:{
      classes: CharacterClassText;
      ifProficient: string;
      missingRequiredProficiency: string;
      noClassAndBackground: string;
      startingEquipment: string;
    },
    goldSection: {
      classes: CharacterClassText;
      startingGold: string;
      randomize: string;
      addGold: string;
      goldPieces: string;
      noClass: string;
    };
  };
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
  addItems: {
    tabTitle: string;
    equipmentCard: EquipmentCardText;
    loadMore: string;
    filters: {
      armor: string;
      potion: string;
      ring: string;
      rod: string;
      scroll: string;
      staff: string;
      wand: string;
      weapon: string;
      wondrous: string;
      otherGear: string;
      filterByType: string;
      searchLabel: string;
      searchPlaceholder: string;
      proficient: string;
      common: string;
      isMagical: string;
      container: string;
    };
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
