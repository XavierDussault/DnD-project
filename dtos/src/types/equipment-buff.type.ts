import Equipment from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { BuffName } from "~dtos/enums/buff-name";
import { Condition } from "~dtos/enums/conditions";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { Language } from "~dtos/enums/languages/languages";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import ConditionAdvantage from "./condition-advantage.type";
import DamageTypeDefense from "./damage-type-defense.type";
import { LimitedUse } from "./limited-use.type";
import { Sights } from "./sights.type";
import SkillAdvantage from "./skill-advantage.type";
import { SpeedModifier } from "./speed-modifier.type";

export default interface EquipmentBuff {
  name: BuffName;
  rarity: Rarity | ((equipment?: Equipment) => Rarity);
  en: (equipment: string) => string;
  fr: (equipment: string) => string;
  requireAttunement: {
    needsAttunement: boolean;
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  };
  buff: {
    descriptionEn:
      | ExplanationSectionText
      | ((equipment?: Equipment) => ExplanationSectionText);
    descriptionFr:
      | ExplanationSectionText
      | ((equipment?: Equipment) => ExplanationSectionText);
    stackingBonus?: { ability: Ability; score: number };
    initiativeAdvantage?: boolean;
    setScore?: { ability: Ability; score: number };
    uses?: LimitedUse;
    spells?: {
      name: SpellName;
      cost: number;
      maxLevel?: number;
      targetLevel?: number;
    }[];
    skillAdvantage?: SkillAdvantage[];
    skillDisadvantage?: SkillAdvantage[];
    spellSavingThrowAdvantage?: boolean;
    damageResistance?: DamageTypeDefense[];
    damageImmunity?: DamageTypeDefense[];
    damageVulnerability?: DamageTypeDefense[];
    conditionAdvantage?: ConditionAdvantage[];
    conditionImmunity?: Condition[];
    diseaseImmunity?: boolean;
    attackBonus?: number | ((equipment?: Equipment) => number);
    damageBonus?: number | ((equipment?: Equipment) => number);
    spellSaveDCBonus?: number;
    spellAttackBonus?: number;
    savingThrowBonus?: number;
    abilitiesBonus?: { ability: Ability; bonus: number }[];
    strengthRequirement?: number;
    armorClassBonus?: number | ((equipment?: Equipment) => number);
    unarmoredArmorClass?: number;
    proficiencyBonus?: number;
    languages?: Language[];
    sight?: Sights;
  } & SpeedModifier;
}
