import { AbilityGenerationMethod } from "~dtos/enums/ability-generation-method";

type AbilityGenerationMethodText = {
  [key in AbilityGenerationMethod]: string;
};

export default AbilityGenerationMethodText;
