import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { ActionTextEn } from "../../ActionTextEn";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { MoneyTypeTextLongEn } from "../../Character/MoneyTypeTextLongEn";
import { MoneyTypeTextShortEn } from "../../Character/MoneyTypeTextShortEn";
import { FormsTextEn } from "../../FormsTextEn";
import { BackgroundNameTextEn } from "../Background/BackgroundNameTextEn";
import { EquipmentCardTextEn } from "./EquipmentCardTextEn";

export const BuilderEquipmentTextEn: BuilderEquipmentText = {
  title: "Choose Equipment",
  startingEquipment: {
    tabTitle: "Starting Equipment",
    choose: "Choose",
    equipment: "Equipment",
    or: "or",
    gold: "Gold",
    classes: CharacterClassTextEn,
    backgrounds: BackgroundNameTextEn,
    ifProficient: "if proficient",
    missingRequiredProficiency: "Missing required proficiency",
    noClassAndBackground:
      "Choose a class or background to view starting equipment options.",
    startingEquipment: "Starting Equipment",
    formsText: FormsTextEn,
    startingGold: "Starting Gold",
    randomize: "Randomize",
    addGold: "Add Starting Gold",
    goldPieces: MoneyTypeTextShortEn.GP,
    noClass: "Choose a class to view starting gold.",
    itemsAddedTo: "Item(s) will be added to",
    otherPossessions: "Other Possessions",
    addStartingEquipment: "Add Starting Equipment",
    clearAll: "Clear All",
    itemsAdded: "Items added to inventory",
    currencyUpdated: "Currency updated",
  },
  currentInventory: {
    tabTitle: "Current Inventory",
    totalWeight: "Total Weight",
    emptyInventory:
      "You currently have no items in your inventory. Add Starting Equipment above or Add Items from the list of available items below.",
    equipmentCard: EquipmentCardTextEn,
  },
  otherPossessions: {
    tabTitle: "Other Possessions",
    personalPossessions: {
      sectionTitle: "Personal Possessions",
      edit: ActionTextEn.edit,
      add: ActionTextEn.add,
    },
    buttons: {
      cancelButton: ActionTextEn.cancel,
      confirmButton: ActionTextEn.save,
    },
    textAreaPlaceHolder: (value: string) =>
      `Add ${value.toLocaleLowerCase("en")} here...`,
    possessionsUpdated: "Possessions updated",
  },
  addItems: {
    tabTitle: "Add Items",
    equipmentCard: EquipmentCardTextEn,
    loadMore: "Load More",
    filters: {
      armor: "Armor",
      potion: "Potion",
      ring: "Ring",
      rod: "Rod",
      scroll: "Scroll",
      staff: "Staff",
      wand: "Wand",
      weapon: "Weapon",
      wondrous: "Wondrous Item",
      otherGear: "Other Gear",
      filterByType: "Filter by Type",
      searchLabel: "Search",
      searchPlaceholder: "Search equipment...",
      proficient: "Proficient",
      common: "Common",
      isMagical: "Magical",
      container: "Container",
    },
  },
  currency: {
    tabTitle: "Currency",
    totalInGPShort: "Total in GP",
    totalInGPLong: "Total Currency in GP",
    currencyShort: MoneyTypeTextShortEn,
    currencyLong: MoneyTypeTextLongEn,
    currencyUpdated: "Currency updated",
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
