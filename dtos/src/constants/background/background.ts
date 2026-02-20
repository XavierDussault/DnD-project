import { BackgroundFeatureName } from "~dtos/enums/background/background-feature-name";
import { BackgroundName } from "~dtos/enums/background/background-name";
import { Source } from "~dtos/enums/source";
import { OptionGroup } from "~dtos/types/options";
import RuleReference from "~dtos/types/rule-reference";
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import StartingEquipmentItem from "../equipment/starting-equipment";
import { ProficienciesSelection } from "../proficienciesSelection";
import { PLAYER_HANDBOOK__2014_BACKGROUNDS } from "./player-handbook-2014-background";

type ProficiencyAlternative = {
  tools?: ProficienciesSelection;
  languages?: ProficienciesSelection;
};

export interface Background extends DescriptionText, RuleReference {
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
  startingEquipment: { groups: StartingEquipmentItem[][] };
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
