import { Source } from "~dtos/enums/source";
import DescriptionText from "~dtos/utils/DescriptionText";
import { OptionGroup } from "../classes/character-class";
import { ProficienciesSelection } from "../proficienciesSelection";
import { DamageType } from "~dtos/enums/damage-type";
import { Condition } from "~dtos/enums/conditions";
import { Ability } from "~dtos/enums/ability";
import { SpellName } from "../spells/basic-rules-2014/spell-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { Size } from "~dtos/enums/size";
import { PLAYER_HANDBOOK_2014_SPECIES } from "./species-handbook-2014";
import { LimitedUse } from "~dtos/types/limited-use";
import RuleReference from "~dtos/types/rule-reference";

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
  conditionAdvantage?: Condition[];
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
}

export const SPECIES = [PLAYER_HANDBOOK_2014_SPECIES].flat();
