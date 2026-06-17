import Equipment from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { BuffName } from "~dtos/enums/buff-name";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { Language } from "~dtos/enums/languages/languages";
import { SkillName } from "~dtos/enums/skill-name";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { LimitedUse } from "./limited-use";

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
    setScore?: { ability: Ability; score: number };
    initiativeAdvantage?: boolean;
    uses?: LimitedUse;
    spells?: {
      name: SpellName;
      cost: number;
      maxLevel?: number;
      targetLevel?: number;
    }[];
    skillAdvantage?: { name: SkillName; fr?: string; en?: string }[];
    skillDisadvantage?: { name: SkillName; fr?: string; en?: string }[];
    spellSavingThrowAdvantage?: boolean;
    damageResistance?: DamageType[];
    damageImmunity?: DamageType[];
    damageVulnerability?: DamageType[];
    conditionAdvantage?: Condition[];
    conditionImmunity?: Condition[];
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
    darkvision?: number;
  };
}
