import { SpeedType } from "~dtos/enums/speed-type";

type SpeedTypeText = {
  [key in SpeedType]: string;
};

export default SpeedTypeText;
