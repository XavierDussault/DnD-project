import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { FeatName } from "~dtos/enums/feat-name";
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import AbilityAdvantage from "./ability-advantage";
import { LimitedUse } from "./limited-use";
import { OptionGroup } from "./options";
import RuleReference from "./rule-reference";
import SkillAdvantage from "./skill-advantage";

export interface Feat extends DescriptionText, RuleReference {
  name: FeatName;
  options?: OptionGroup[];
  prerequesite?: {
    condition: (character: Character) => boolean;
  } & ShortDescription;
  armor?: ArmorType[];
  abilityIncrease?: {
    abilities: Ability[];
    score: number;
  }[];
  uses?: LimitedUse;
  skillAdvantage?: SkillAdvantage[];
  initiativeAdvantage?: boolean;
  spellSavingThrowAdvantage?: boolean;
  savingThrowAdvantage?: AbilityAdvantage[] ;
}
