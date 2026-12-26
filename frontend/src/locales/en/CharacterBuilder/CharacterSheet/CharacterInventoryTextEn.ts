import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import { MoneyTypeTextLongEn } from "../../Character/MoneyTypeTextLongEn";
import { FormsTextEn } from "../../FormsTextEn";
import { CharacteristicsTextEn } from "../Background/CharacteristicsTextEn";
import { AddItemsTextEn } from "../Equipment/AddItemsTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { ArmorTextEn } from "../Equipment/ArmorTextEn";
import { CurrencySectionTextEn } from "../Equipment/CurrencySectionTextEn";
import { EquipmentCardTextEn } from "../Equipment/EquipmentCardTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { EquipmentTypeTextEn } from "../Equipment/EquipmentTypeTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponPropertiesTextEn } from "../Equipment/WeaponPropertiesTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";

export const CharacterInventoryTextEn: CharacterInventoryText = {
  inventory: "Inventory",
  weightCarried: "Weight Carried",
  unencumbered: "Unencumbered",
  encumbered: "Encumbered",
  heavilyEncumbered: "Heavily Encumbered",
  overCarryingCapacity: "Over Carrying Capacity",
  searchPlaceholder: "Search...",
  manageInventory: "Manage Inventory",
  equipment: "Equipment",
  legacy: "Legacy",
  gear: "Gear",
  charges: "Charges",
  range: "Range",
  tabs: {
    all: "All",
    equipment: "Equipment",
    attunement: "Attunement",
    possessions: "Other Possessions",
  },
  tableHeaders: {
    active: "Active",
    name: "Name",
    weight: "Weight",
    qty: "Qty",
    cost: "Cost",
    notes: "Notes",
  },
  encumbrance: {
    title: "Encumbrance",
    carryingCapacity: "Carrying Capacity",
    pushDragLift: "Push, Drag, or Lift",
    encumberedWeight: "Encumbered Weight",
    heavilyEncumberedWeight: "Heavily Encumbered Weight",
    currentWeightDistribution: "Current Weight Distribution",
    items: "Items",
    coins: "Coins",
    Ignore: {
      title: "No Encumbrance",
      description: [
        "Encumbrance rules are not currently applied to this character.",
      ],
    },
    Variant: {
      title: "Variant: Encumbrance",
      description: [
        "The rules for lifting and carrying are intentionally simple. Here is a variant if you are looking for more detailed rules for determining how a character is hindered by the weight of equipment. When you use this variant, ignore the Strength column of the Armor table.",
        "If you carry weight in excess of 5 times your Strength score, you are encumbered, which means your speed drops by 10 feet.",
        "If you carry weight in excess of 10 times your Strength score, up to your maximum carrying capacity, you are instead heavily encumbered, which means your speed drops by 20 feet and you have disadvantage on ability checks, attack rolls, and saving throws that use Strength, Dexterity, or Constitution.",
      ],
    },
    Use: {
      title: "Lifting and Carrying",
      description: [
        "Your Strength score determines the amount of weight you can bear. The following terms define what you can lift or carry.",
        "<strong>Carrying Capacity.</strong> Your carrying capacity is your Strength score multiplied by 15. This is the weight (in pounds) that you can carry, which is high enough that most characters don't usually have to worry about it.",
        "<strong>Push, Drag, or Lift.</strong> You can push, drag, or lift a weight in pounds up to twice your carrying capacity (or 30 times your Strength score). While pushing or dragging weight in excess of your carrying capacity, your speed drops to 5 feet.",
        "<strong>Size and Strength.</strong> Larger creatures can bear more weight, whereas Tiny creatures can carry less. For each size category above Medium, double the creature's carrying capacity and the amount it can push, drag, or lift. For a Tiny creature, halve these weights.",
      ],
    },
  },
  slideover: {
    itemDescription: "Item Description",
    contents: "Contents",
    noContents: "There are no items in your",
    addItems: AddItemsTextEn,
    manageInventory: "Manage Inventory",
    myInventory: "My Inventory",
    containerDetails: "Container Details",
    equipment: "Equipment",
  },
  addItemsToContainer: "Add Items to Your",
  showContents: "Show Contents",
  hideContents: "Hide Contents",
  manageCoins: "Manage Coins",
  myCoins: "My Coins",
  lifestyleExpenses: "Lifestyle Expenses",
  attunedItems: "Attuned Items",
  itemsRequiringAttunement: "Items Requiring Attunement",
  noItemsToAttune:
    "Items that you can attune to will display here as you make them active.",
  chooseItem: "Choose an item from the Right",
  equipmentCard: EquipmentCardTextEn,
  otherPossessions: "Other Possessions",
  enterNotes: "Enter any notes here!",
  possessionsUpdated: "Possessions updated",
  emptyPossessions:
    "+ Add other possessions, treasure, or holdings for your character in this section.",
  moneyTypeNames: MoneyTypeTextLongEn,
  equipmentNames: {
    ...EquipmentNameTextEn,
    ...ArmorCategoryTextEn,
    ...WeaponsTextEn,
    ...ToolsTextEn,
  },
  equipmentTypes: EquipmentTypeTextEn,
  armorCategories: ArmorCategoryTextEn,
  armorTypes: ArmorTextEn,
  weaponGroups: WeaponsTextEn,
  weapons: WeaponsTextEn,
  weaponProperties: WeaponPropertiesTextEn,
  currency: CurrencySectionTextEn,
  characteristics: CharacteristicsTextEn,
  select: FormsTextEn,
};
