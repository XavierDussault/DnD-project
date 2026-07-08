import { SpeedType } from "~dtos/enums/speed-type";

export interface SpeedModifier {
  speedBoost?: number;
  speedBoostType?: SpeedType;
  grantsSpeedType?: { speed: number; type: SpeedType };
  mirrorWalkSpeed?: SpeedType;
  minWalkSpeed?: number;
}
