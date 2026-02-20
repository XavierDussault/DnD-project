import FiledDescriptionText from "../FieldDescriptionText";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

interface AdvancementText extends FiledDescriptionText {
  [AdvancementType.XP]: string;
  [AdvancementType.MILESTONE]: string;
}

interface HitPointsText extends FiledDescriptionText {
  [HitPointsManagement.FIXED]: string;
  [HitPointsManagement.MANUAL]: string;
}

interface EncumbranceText extends FiledDescriptionText {
  [EncumbraceType.USE]: string;
  [EncumbraceType.IGNORE]: string;
  [EncumbraceType.VARIANT]: string;
}

export default interface BuilderSettingsText {
  title: string;
  advancement: AdvancementText;
  hitPoints: HitPointsText;
  encumbrance: EncumbranceText;
  coinWeight: FiledDescriptionText;
  explanations: ExplanationSectionText[];
  updateSuccess: string;
}
