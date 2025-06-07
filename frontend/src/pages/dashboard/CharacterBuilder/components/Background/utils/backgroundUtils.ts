import { BACKGROUNDS } from "~dtos/constants/background/background";
import { BackgroundFeatureName } from "~dtos/enums/background/background-feature-name";
import { Source } from "~dtos/enums/source";
import { SourceCategory } from "~dtos/enums/source-category";

export function mapSourceToSourceCategory(
  source: Source,
  edition: 2014 | 2024,
) {
  switch (source) {
    case Source.PLAYER_HANDBOOK:
    case Source.MONSTER_MANUAL:
    case Source.DUNGEON_MASTER_GUIDE:
      if (edition === 2014) {
        return SourceCategory.CORE_RULES_2014;
      } else {
        return SourceCategory.CORE_RULES;
      }
    default:
      return SourceCategory.EXPENDED_RULES;
  }
}

export function findReferenceBackground(featureName: BackgroundFeatureName) {
  return BACKGROUNDS.find(
    (background) => background.feature.backgroundFeatureName === featureName,
  );
}
