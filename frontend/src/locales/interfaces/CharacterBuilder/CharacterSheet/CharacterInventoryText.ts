import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import MoneyTypeText from "../../Character/MoneyTypeShortText";
import FormsText from "../../FormsText";
import CharacteristicsText from "../Background/CharacteristicsText";
import AddItemsText from "../Equipment/AddItemsText";
import ArmorCategoryText from "../Equipment/ArmorCategoryText";
import ArmorText from "../Equipment/ArmorText";
import CurrencySectionText from "../Equipment/CurrencySectionText";
import EquipmentCardText, {
  AllEquipmentNamesText,
} from "../Equipment/EquipmentCardText";
import EquipmentTypeText from "../Equipment/EquipmentTypeText";
import WeaponPropertiesText from "../Equipment/WeaponPropertiesText";
import WeaponsText from "../Equipment/WeaponsText";

export default interface CharacterInventoryText {
  inventory: string;
  weightCarried: string;
  unencumbered: string;
  encumbered: string;
  heavilyEncumbered: string;
  overCarryingCapacity: string;
  searchPlaceholder: string;
  manageInventory: string;
  equipment: string;
  gear: string;
  legacy: string;
  charges: string;
  range: string;
  tabs: {
    all: string;
    equipment: string;
    attunement: string;
    possessions: string;
  };
  tableHeaders: {
    active: string;
    name: string;
    weight: string;
    qty: string;
    cost: string;
    notes: string;
  };
  encumbrance: {
    title: string;
    carryingCapacity: string;
    pushDragLift: string;
    encumberedWeight: string;
    heavilyEncumberedWeight: string;
    currentWeightDistribution: string;
    items: string;
    coins: string;
  } & Record<EncumbraceType, { title: string; description: string[] }>;
  slideover: {
    itemDescription: string;
    contents: string;
    noContents: string;
    addItems: AddItemsText;
    manageInventory: string;
    myInventory: string;
    containerDetails: string;
    equipment: string;
  };
  addItemsToContainer: string;
  showContents: string;
  hideContents: string;
  manageCoins: string;
  myCoins: string;
  lifestyleExpenses: string;
  attunedItems: string;
  itemsRequiringAttunement: string;
  noItemsToAttune: string;
  chooseItem: string;
  equipmentCard: EquipmentCardText;
  otherPossessions: string;
  emptyPossessions: string;
  possessionsUpdated: string;
  enterNotes: string;
  moneyTypeNames: MoneyTypeText;
  equipmentNames: AllEquipmentNamesText;
  equipmentTypes: EquipmentTypeText;
  armorCategories: ArmorCategoryText;
  armorTypes: ArmorText;
  weaponGroups: WeaponsText;
  weapons: WeaponsText;
  weaponProperties: WeaponPropertiesText;
  currency: CurrencySectionText;
  characteristics: CharacteristicsText;
  select: FormsText;
}
