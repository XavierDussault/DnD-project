import EquipmentCardText from "./EquipmentCardText";

export default interface AddItemsText {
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
}
