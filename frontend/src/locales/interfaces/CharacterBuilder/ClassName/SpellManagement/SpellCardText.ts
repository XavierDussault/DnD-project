import AbilityText from "@/locales/interfaces/Character/AbilityText";
import DamageTypeText from "@/locales/interfaces/Character/DamageTypeText";
import MagicSchoolText from "@/locales/interfaces/Character/MagicSchoolText";
import SpellText from "@/locales/interfaces/Character/SpellText";
import { Source } from "~dtos/enums/source";
import { SpellDuration } from "~dtos/types/spell.type";
import SlotRechargeText from "../../CharacterSheet/SlotRechargeText";

export default interface SpellCardText {
  header: {
    names: SpellText;
    concentration: string;
    legacy: string;
    level: (level: number) => string;
    learn: string;
    prepare: string;
    unprepare: string;
    remove: string;
  };
  description: {
    legacy: string;
    level: (level: number) => string;
    magicSchools: MagicSchoolText;
    labels: {
      castingTime: string;
      rangeAndArea: string;
      components: string;
      duration: string;
      attackAndSave: string;
      source: string;
    };
    values: {
      castingTime: (duration: SpellDuration) => string;
      range: (range: number) => string;
      feet: string;
      duration: (duration: SpellDuration, concentration: boolean) => string;
      attackAndSave: AbilityText;
      source: (source: Source, edition?: number) => string;
    };
    spellCasting: {
      levelLabel: string;
      cast: string;
      level: (level: number) => string;
      spells: string;
      pact: string;
      atWill: string;
      ritual: string;
      ki: string;
      charges: string;
      charge: string;
      recharge: string;
      extendedDuration: string;
      extendedArea: string;
      rays: string;
      targets: string;
      additionnalRays: string;
      additionnalTargetss: string;
      damage: string;
      extraDamage: string;
      feet: string;
      damageTypes: DamageTypeText;
      slotRecharge: SlotRechargeText;
    };
  };
}
