import TimeUnitText from "@/locales/interfaces/Character/TimeUnitText";
import { TimeUnit } from "~dtos/enums/time-unit";

export const TimeUnitTextFr: TimeUnitText = {
  [TimeUnit.ACTION]: "Action",
  [TimeUnit.BONUS_ACTION]: "Action bonus",
  [TimeUnit.REACTION]: "Réaction",
  [TimeUnit.ROUND]: "tour",
  [TimeUnit.SPECIAL]: "Spécial",
  [TimeUnit.MINUTE]: "minute",
  [TimeUnit.HOUR]: "heure",
  [TimeUnit.DAY]: "jour",
};
