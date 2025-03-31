import TimeUnitText from "@/locales/interfaces/Character/TimeUnitText";
import { TimeUnit } from "~dtos/enums/time-unit";

export const TimeUnitTextEn: TimeUnitText = {
  [TimeUnit.ACTION]: TimeUnit.ACTION,
  [TimeUnit.BONUS_ACTION]: TimeUnit.BONUS_ACTION,
  [TimeUnit.REACTION]: TimeUnit.REACTION,
  [TimeUnit.ROUND]: TimeUnit.ROUND,
  [TimeUnit.SPECIAL]: TimeUnit.SPECIAL,
  [TimeUnit.MINUTE]: TimeUnit.MINUTE,
  [TimeUnit.HOUR]: TimeUnit.HOUR,
  [TimeUnit.DAY]: TimeUnit.DAY,
};
