import SightTypeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SightTypeText";
import { SightType } from "~dtos/enums/sight-type";

export const SightTypeTextFr: SightTypeText = {
  [SightType.BLINDSIGHT]: "Vision aveugle",
  [SightType.DARKVISION]: "Vision dans le noir",
  [SightType.TREMORSENSE]: "Perception des vibrations",
  [SightType.TRUESIGHT]: "Vision véritable",
};
