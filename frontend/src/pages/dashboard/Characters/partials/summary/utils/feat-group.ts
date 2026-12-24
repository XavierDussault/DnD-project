import { SourceCategory } from "~dtos/enums/source-category";
import { Feat } from "~dtos/types/feats.type";

export default interface FeatGroup {
  readonly source: SourceCategory;
  readonly feats: Feat[];
}
