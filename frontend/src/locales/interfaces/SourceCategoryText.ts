import { SourceCategory } from "~dtos/enums/source-category";

type SourceCategoryText = {
  [key in SourceCategory]: string;
};

export default SourceCategoryText;
