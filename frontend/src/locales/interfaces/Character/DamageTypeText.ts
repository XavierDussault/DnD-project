import { DamageType } from "~dtos/enums/damage-type";

type DamageTypeText = {
  [key in DamageType]: string;
};

export default DamageTypeText;
