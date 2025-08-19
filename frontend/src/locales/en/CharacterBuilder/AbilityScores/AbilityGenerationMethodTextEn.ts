import AbilityGenerationMethodText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/AbilityGenerationMethodText";
import { AbilityGenerationMethod } from "~dtos/enums/ability-generation-method";

export const AbilityGenersationMethodTextEn: AbilityGenerationMethodText = {
  [AbilityGenerationMethod.STANDARD_ARRAY]:
    AbilityGenerationMethod.STANDARD_ARRAY,
  [AbilityGenerationMethod.ROLLED_MANUAL]:
    AbilityGenerationMethod.ROLLED_MANUAL,
  [AbilityGenerationMethod.POINT_BUY]: AbilityGenerationMethod.POINT_BUY,
};
