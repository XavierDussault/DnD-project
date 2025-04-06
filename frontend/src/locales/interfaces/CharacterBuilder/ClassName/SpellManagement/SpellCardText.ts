import AbilityText from "@/locales/interfaces/Character/AbilityText";
import MagicSchoolText from "@/locales/interfaces/Character/MagicSchoolText";
import SpellText from "@/locales/interfaces/Character/SpellText";
import { SpellDuration } from "~dtos/constants/spells/spell";
import { Source } from "~dtos/enums/source";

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
      attackAndsave: string;
      source: string;
    };
    values: {
      castingTime: (duration: SpellDuration) => string;
      range: (range: number) => string;
      feet: string;
      duration: (duration: SpellDuration, concentration: boolean) => string;
      attackAndsave: AbilityText;
      source: (source: Source, edition?: number) => string;
    };
  };
}
