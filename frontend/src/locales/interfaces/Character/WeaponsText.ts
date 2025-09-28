import {
  WeaponCategory,
  WeaponGroup,
} from "~dtos/enums/equipment/weapon-classification";

type WeaponsText = {
  [key in WeaponCategory | WeaponGroup]: string;
};

export default WeaponsText;
