import { CombatActionsKey } from "@/pages/dashboard/Characters/utils/enum/combat-actions-keys";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

type CombatActionText = {
  [key in CombatActionsKey]: {
    title: string;
    header?: string;
    description: ExplanationSectionText;
  };
};

export default CombatActionText;
