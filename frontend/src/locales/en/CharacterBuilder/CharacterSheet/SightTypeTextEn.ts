import SightTypeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SightTypeText";
import { SightType } from "~dtos/enums/sight-type";

export const SightTypeTextEn: SightTypeText = {
  [SightType.BLINDSIGHT]: SightType.BLINDSIGHT,
  [SightType.DARKVISION]: SightType.DARKVISION,
  [SightType.TREMORSENSE]: SightType.TREMORSENSE,
  [SightType.TRUESIGHT]: SightType.TRUESIGHT,
};
