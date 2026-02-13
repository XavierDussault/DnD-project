import { EquipmentName } from "~dtos/enums/equipment/equipment-name";

type EquipmentNameText = {
  [key in EquipmentName]: string;
};

export default EquipmentNameText;
