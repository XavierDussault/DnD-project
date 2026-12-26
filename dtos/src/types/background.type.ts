import StartingEquipmentItem from "~dtos/constants/equipment/starting-equipment";
import { ProficienciesSelection } from "~dtos/constants/proficienciesSelection";
import { BackgroundFeatureName } from "~dtos/enums/background/background-feature-name";
import { BackgroundName } from "~dtos/enums/background/background-name";
import { Source } from "~dtos/enums/source";
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import { OptionGroup } from "./options.type";
import RuleReference from "./rule-reference.type";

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
