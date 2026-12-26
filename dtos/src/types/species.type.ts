import { ProficienciesSelection } from "~dtos/constants/proficienciesSelection";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Ability } from "~dtos/enums/ability";
import { Size } from "~dtos/enums/size";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import DescriptionText from "~dtos/utils/DescriptionText";
import AbilityAdvantage from "./ability-advantage.type";
import { ActionGrant } from "./action-grant";
import ConditionAdvantage from "./condition-advantage.type";
import DamageTypeDefense from "./damage-type-defense.type";
import { LimitedUse } from "./limited-use.type";
import { OptionGroup } from "./options.type";
import RuleReference from "./rule-reference.type";
import { Sights } from "./sights.type";
import { Speeds } from "./speeds.type";

export interface SpecieCore extends DescriptionText, RuleReference {
  name: SpeciesName;
  features: SpeciesFeature[];
  image: string;
}

export interface Specie extends SpecieCore {
  subSpecies: SpecieCore[];
  size: Size;
  speed: Speeds;
  languages: ProficienciesSelection;
}

export interface SpeciesFeature extends DescriptionText {
  name: SpeciesFeatureName;
  options?: OptionGroup[];
  skills?: ProficienciesSelection;
  tools?: ProficienciesSelection;
  languages?: ProficienciesSelection;
  weapons?: ProficienciesSelection;
  armor?: ProficienciesSelection;
  sight?: Sights;
  speed?: Speeds;
  damageResistance?: DamageTypeDefense[];
  conditionAdvantage?: ConditionAdvantage[];
  abilityIncrease?: {
    abilities: Ability[];
    score: number;
    options?: OptionGroup;
  }[];
  spells?:
    | { level: number; spellName: SpellName; uses?: LimitedUse }[]
    | OptionGroup;
  actionGrants?: ActionGrant[];
  uses?: LimitedUse;
  initiativeAdvantage?: boolean;
  magicalSleepImmunity?: boolean;
  diseaseImmunity?: boolean;
  savingThrowAdvantage?: AbilityAdvantage[];
}
