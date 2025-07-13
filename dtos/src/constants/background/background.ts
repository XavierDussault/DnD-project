import { BackgroundName } from "~dtos/enums/background/background-name";
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import { BackgroundFeatureName } from "~dtos/enums/background/background-feature-name";
import { Source } from "~dtos/enums/source";
import { OptionGroup } from "../classes/character-class";
import { PLAYER_HANDBOOK__2014_BACKGROUNDS } from "./player-handbook-2014-background";
import { ProficienciesSelection } from "../proficienciesSelection";

type ProficiencyAlternative = {
  tools?: ProficienciesSelection;
  languages?: ProficienciesSelection;
};

export interface Background extends DescriptionText {
  name: BackgroundName;
  skills: ProficienciesSelection;
  tools?: ProficienciesSelection & {
    alternatives?: ProficiencyAlternative[];
  };
  languages?: OptionGroup & {
    alternatives?: ProficiencyAlternative[];
  };
  feature: BackgroundFeature;
  characteristics: BackgroundCharacteristics;
  featureVariant: BackgroundFeature[];
  // TODO startingEquipment: [];
  source: Source;
  edition: 2014 | 2024;
}

export interface BackgroundVariants {
  name: BackgroundName;
  feature?: BackgroundFeature;
  source: Source;
}

export interface BackgroundFeature extends DescriptionText {
  backgroundFeatureName: BackgroundFeatureName;
}

export interface BackgroundCharacteristics extends DescriptionText {
  name: BackgroundName;
  personality: ShortDescription[];
  ideals: ShortDescription[];
  bonds: ShortDescription[];
  flaws: ShortDescription[];
}

export const BACKGROUNDS = [PLAYER_HANDBOOK__2014_BACKGROUNDS].flat();
