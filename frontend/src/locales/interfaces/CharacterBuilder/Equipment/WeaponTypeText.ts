import { WeaponType } from "~dtos/enums/equipment/weapon-classification";

type WeaponTypeText = {
  [key in WeaponType]: string;
};

export default WeaponTypeText;
