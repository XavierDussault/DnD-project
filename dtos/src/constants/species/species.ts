import { Ability } from "~dtos/enums/ability";
import { DamageType } from "~dtos/enums/damage-type";
import { Size } from "~dtos/enums/size";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import ConditionAdvantage from "~dtos/types/condition-advantage";
import { LimitedUse } from "~dtos/types/limited-use";
import { OptionGroup } from "~dtos/types/options";
import RuleReference from "~dtos/types/rule-reference";
import DescriptionText from "~dtos/utils/DescriptionText";
import { ProficienciesSelection } from "../proficienciesSelection";
import { SpellName } from "../spells/basic-rules-2014/spell-name";
import { PLAYER_HANDBOOK_2014_SPECIES } from "./species-handbook-2014";

export interface SpecieCore extends DescriptionText, RuleReference {
  name: SpeciesName;
  features: SpeciesFeature[];
  image: string;
}

export interface Specie extends SpecieCore {
  subSpecies: SpecieCore[];
  size: Size;
  speed: number;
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
  darkvision?: number;
  speed?: number;
  damageResistance?: DamageType[];
  conditionAdvantage?: ConditionAdvantage[];
  abilityIncrease?: {
    abilities: Ability[];
    score: number;
    options?: OptionGroup;
  }[];
  spells?:
    | { level: number; spellName: SpellName; uses?: LimitedUse }[]
    | OptionGroup;
  uses?: LimitedUse;
  initiativeAdvantage?: boolean;
  magicalSleepImmunity?: boolean;
}

export const SPECIES = [PLAYER_HANDBOOK_2014_SPECIES].flat();
