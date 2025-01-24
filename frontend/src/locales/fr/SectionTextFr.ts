import { SourceCategory } from "~dtos/enums/source-category";
import SectionText from "../interfaces/SectionText";

export const SectionTextFr: SectionText = {
  [SourceCategory.CORE_RULES]: "Règles de base",
  [SourceCategory.EXPENDED_RULES]: "Règles étendues",
  [SourceCategory.HUMBLEWOOD]: SourceCategory.HUMBLEWOOD,
  [SourceCategory.KOBOLD_PRESS]: SourceCategory.KOBOLD_PRESS,
  [SourceCategory.OTHER]: "Autre",
};
