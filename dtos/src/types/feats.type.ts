import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { FeatName } from "~dtos/enums/feat-name";
import { SkillName } from "~dtos/enums/skill-name";
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import AbilityAdvantage from "./ability-advantage.type";
import { ActionGrant } from "./action-grant";
import { LimitedUse } from "./limited-use.type";
import { OptionGroup } from "./options.type";
import RuleReference from "./rule-reference.type";
import SkillAdvantage from "./skill-advantage.type";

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
  actionGrants?: ActionGrant[];
  sharedResourceId?: string;
  uses?: LimitedUse;
  skillAdvantage?: SkillAdvantage[];
  initiativeAdvantage?: boolean;
  initiativeBonus?: number;
  passiveSkillBonus?: { skills: SkillName[]; bonus: number };
  spellSavingThrowAdvantage?: boolean;
  savingThrowAdvantage?: AbilityAdvantage[];
}
