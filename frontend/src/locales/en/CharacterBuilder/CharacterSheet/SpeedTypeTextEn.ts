import SpeedTypeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SpeedTypeText";
import { SpeedType } from "~dtos/enums/speed-type";

export const SpeedTypeTextEn: SpeedTypeText = {
  [SpeedType.BURROWING]: SpeedType.BURROWING,
  [SpeedType.CLIMBING]: SpeedType.CLIMBING,
  [SpeedType.FLYING]: SpeedType.FLYING,
  [SpeedType.SWIMMING]: SpeedType.SWIMMING,
  [SpeedType.WALKING]: SpeedType.WALKING,
};
