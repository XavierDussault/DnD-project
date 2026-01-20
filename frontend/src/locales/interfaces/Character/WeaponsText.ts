import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";

type WeaponsText = {
  [key in WeaponCategory | WeaponGroupName]: string;
};

export default WeaponsText;
