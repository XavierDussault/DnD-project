import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SkillName } from "~dtos/enums/skill-name";
import ConditionAdvantage from "./condition-advantage.type";
import { LimitedUse } from "./limited-use.type";
import { Sighted } from "./sighted.type";
import SkillAdvantage from "./skill-advantage.type";

export interface SpellModifier {
  spellName?: SpellName;
  className?: ClassName;
  spellLevel?: number;
  damageAbility?: Ability;
  range?: number;
}

export type SpellGrantCasting =
  | { kind: "atWill" }
  | { kind: "pactSlot" }
  | {
      kind: "resource";
      resourceId: SharedResourceId;
      cost: number;
      getMaxCost?: (character: Character) => number | undefined;
    };

export interface SpellGrant {
  spellName: SpellName;
  casting: SpellGrantCasting;
}

export interface FeatureEffects extends Sighted {
  skillAdvantage?: SkillAdvantage[];
  conditionAdvantage?: ConditionAdvantage[];
  carryingCapacityMultiplier?: number;
  spellModifiers?: SpellModifier[];
}

export interface OptionEffects extends FeatureEffects {
  name: string;
  skills?: SkillName[];
  spellGrants?: SpellGrant[];
  uses?: LimitedUse;
}
