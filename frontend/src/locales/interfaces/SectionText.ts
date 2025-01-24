import { SourceCategory } from "~dtos/enums/source-category";

export default interface SectionText {
  [SourceCategory.CORE_RULES]: string;
  [SourceCategory.EXPENDED_RULES]: string;
  [SourceCategory.HUMBLEWOOD]: string;
  [SourceCategory.KOBOLD_PRESS]: string;
  [SourceCategory.OTHER]: string;
}
