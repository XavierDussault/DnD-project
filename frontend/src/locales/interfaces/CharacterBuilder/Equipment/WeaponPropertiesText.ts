import { WeaponProperty } from "~dtos/enums/equipment/weapon-classification";

type WeaponPropertiesText = {
  [key in WeaponProperty]: string;
};

export default WeaponPropertiesText;
