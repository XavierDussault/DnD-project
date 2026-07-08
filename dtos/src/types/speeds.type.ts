import { SpeedType } from "~dtos/enums/speed-type";

export type Speeds = {
  [key in SpeedType]: number;
};

export type CharacterSpeeds = {
  effective: Speeds;
  base: Speeds;
};
