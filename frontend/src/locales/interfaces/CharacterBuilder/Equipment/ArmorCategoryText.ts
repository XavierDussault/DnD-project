import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";

type ArmorCategoryText = {
  [key in ArmorCategoryName]: string;
};

export default ArmorCategoryText;
