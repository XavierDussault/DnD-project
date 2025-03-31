import { TimeUnit } from "~dtos/enums/time-unit";

type TimeUnitText = {
  [key in TimeUnit]: string;
};

export default TimeUnitText;
