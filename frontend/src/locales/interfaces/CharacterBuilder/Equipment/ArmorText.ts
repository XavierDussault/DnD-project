import { ArmorType } from "~dtos/enums/armor-type";

type ArmorText = {
  [key in ArmorType]: string;
};

export default ArmorText;
