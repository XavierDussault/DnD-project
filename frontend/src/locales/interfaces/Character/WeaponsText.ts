import {
  WeaponCategory,
  WeaponGroup,
} from "~dtos/enums/weapons/weapon-classification";

type WeaponsText = {
  [key in WeaponCategory | WeaponGroup]: string;
};

export default WeaponsText;
