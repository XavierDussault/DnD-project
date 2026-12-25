import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import DamageTypeText from "../../Character/DamageTypeText";

export default interface RestText {
  shortLabel: string;
  longLabel: string;
  confirm: string;
  recover: string;
  short: {
    title: string;
    description: string;
    hitDie: string;
    total: string;
    healing: string;
    roll: string;
    takeRest: string;
    reset: string;
    damageTypes: DamageTypeText;
  };
  long: {
    title: string;
    description: string[];
    hitPoints: string;
    hitDice: string;
    spellSlots: string;
    pactMagicSlots: string;
    takeRest: string;
    cannotStart: string;
    benefitsDescription: ExplanationSectionText;
    interruptionsDescription: ExplanationSectionText;
  };
}
