import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { MoneyTypeTextShortEn } from "../../Character/MoneyTypeTextShortEn";
import { MoneyTypeTextLongEn } from "../../Character/MoneyTypeTextLongEn";

export const BuilderEquipmentTextEn: BuilderEquipmentText = {
  title: "Choose Equipment",
  startingEquipment: {
    tabTitle: "Starting Equipment",
  },
  currentInventory: {
    tabTitle: "Current Inventory",
    totalWeight: "Total Weight",
    emptyInventory: "Empty Inventory",
  },
  otherPossessions: {
    tabTitle: "Other Possessions",
    personalPossessions: {
      sectionTitle: "Personal Possessions",
      edit: "Edit Possessions",
    },
  },
  addItems: {
    tabTitle: "Add Items",
  },
  currency: {
    tabTitle: "Currency",
    totalInGPShort: "Total in GP",
    totalInGPLong: "Total Currency in GP",
    currencyShort: MoneyTypeTextShortEn,
    currencyLong: MoneyTypeTextLongEn,
  },
  explanations: [
    {
      title: "Choose Equipment",
      paragraphs: [
        {
          content: [
            "In this step, you will select weapons, armor, and other adventuring gear for your character.",
          ],
        },
        {
          title: "Starting Equipment",
          content: [
            "Your starting equipment options will be displayed on the next screen. Your class and background determine your character’s starting equipment. Review the options and add the appropriate items using Manage Equipment.",
          ],
        },
        {
          title: "Starting Gold",
          content: [
            "Instead of taking the gear given to you by your class and background, you can purchase starting equipment. You have a number of gold pieces (GP) to spend based on your class, as shown on the next screen if you choose this option.",
          ],
        },
      ],
    },
  ],
};
