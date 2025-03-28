import { SourceCategory } from "~dtos/enums/source-category";
import SourceCategoryText from "../interfaces/SourceCategoryText";

export const SourceCategoryTextFr: SourceCategoryText = {
  [SourceCategory.CORE_RULES]: "Règles de base",
  [SourceCategory.EXPENDED_RULES]: "Règles étendues",
  [SourceCategory.HUMBLEWOOD]: SourceCategory.HUMBLEWOOD,
  [SourceCategory.KOBOLD_PRESS]: SourceCategory.KOBOLD_PRESS,
  [SourceCategory.OTHER]: "Autre",
};
