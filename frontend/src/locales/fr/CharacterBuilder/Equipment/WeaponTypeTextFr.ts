import WeaponTypeText from "@/locales/interfaces/CharacterBuilder/Equipment/WeaponTypeText";
import { WeaponType } from "~dtos/enums/equipment/weapon-classification";

export const WeaponTypeTextFr: WeaponTypeText = {
  [WeaponType.MELEE]: "Corps à corps",
  [WeaponType.RANGED]: "À distance",
};
