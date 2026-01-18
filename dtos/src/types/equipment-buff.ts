import Equipment from "~dtos/constants/equipment/equipment";
import { Skill } from "~dtos/constants/skills";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { BuffName } from "~dtos/enums/buff-name";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { Language } from "~dtos/enums/languages/languages";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { LimitedUse } from "./limited-use";

export default interface EquipmentBuff {
  name: BuffName;
  rarity: Rarity | ((equipmment: Equipment) => Rarity);
  en: string | ((equipmment: string) => string);
  fr: string | ((equipmment: string) => string);
  requireAttunement: {
    needsAttunement: boolean;
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  };
  buff: {
    descriptionEn:
      | ExplanationSectionText
      | ((equipmment: Equipment) => ExplanationSectionText);
    descriptionFr:
      | ExplanationSectionText
      | ((equipmment: Equipment) => ExplanationSectionText);
    stackingBonus?: { ability: Ability; score: number };
    setScore?: { ability: Ability; score: number };
    initiativeAdvantage?: boolean;
    uses?: LimitedUse;
    spells?: {
      name: SpellName;
      cost: number;
      maxLevel?: number;
      targetLevel?: number;
    }[];
    skillAdvantage?: Skill[];
    skillDisadvantage?: Skill[];
    spellSavingThrowAdvantage?: boolean;
    damageResistance?: DamageType[];
    damageImmunity?: DamageType[];
    damageVulnerability?: DamageType[];
    conditionAdvantage?: Condition[];
    conditionImmunity?: Condition[];
    attackBonus?: number | ((equipmment: Equipment) => number);
    damageBonus?: number | ((equipmment: Equipment) => number);
    spellSaveDCBonus?: number;
    spellAttackBonus?: number;
    savingThrowBonus?: number;
    abilitiesBonus?: { ability: Ability; bonus: number }[];
    strengthRequirement?: number;
    armorClassBonus?: number | ((equipmment: Equipment) => number);
    unarmoredArmorClass?: number;
    proficiencyBonus?: number;
    languages?: Language[];
    darkvision?: number;
  };
}
