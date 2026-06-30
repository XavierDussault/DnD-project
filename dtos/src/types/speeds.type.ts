import { SpeedType } from "~dtos/enums/speed-type";

export type Speeds = {
  [key in SpeedType]: number;
}
