import SpeedTypeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SpeedTypeText";
import { SpeedType } from "~dtos/enums/speed-type";

export const SpeedTypeTextFr: SpeedTypeText = {
  [SpeedType.BURROWING]: "Creusement",
  [SpeedType.CLIMBING]: "Escalade",
  [SpeedType.FLYING]: "Vol",
  [SpeedType.SWIMMING]: "Nage",
  [SpeedType.WALKING]: "Marche",
};
