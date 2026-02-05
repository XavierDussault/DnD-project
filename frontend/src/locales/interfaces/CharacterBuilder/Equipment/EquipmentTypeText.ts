import { EquipmentType } from "~dtos/enums/equipment/equipment-type";

type EquipmentTypeText = {
  [key in EquipmentType]: string;
};

export default EquipmentTypeText;
