import AbilityGenerationMethodText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/AbilityGenerationMethodText";
import { AbilityGenerationMethod } from "~dtos/enums/ability-generation-method";

export const AbilityGenersationMethodTextFr: AbilityGenerationMethodText = {
  [AbilityGenerationMethod.STANDARD_ARRAY]: "Tableau standard",
  [AbilityGenerationMethod.ROLLED_MANUAL]: "Manuel/aléatoire",
  [AbilityGenerationMethod.POINT_BUY]: "Coût en points",
};
