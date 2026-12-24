import { SourceCategory } from "~dtos/enums/source-category";
import SourceCategoryText from "../interfaces/SourceCategoryText";

export const SourceCategoryTextFr: SourceCategoryText = {
  [SourceCategory.CORE_RULES]: "Règles de base",
  [SourceCategory.CORE_RULES_2014]: "Règles de base 2014",
  [SourceCategory.EXPENDED_RULES]: "Règles étendues",
  [SourceCategory.CRITICAL_ROLE]: SourceCategory.CRITICAL_ROLE,
  [SourceCategory.HUMBLEWOOD]: SourceCategory.HUMBLEWOOD,
  [SourceCategory.KOBOLD_PRESS]: SourceCategory.KOBOLD_PRESS,
  [SourceCategory.OTHER]: "Autre",
};
