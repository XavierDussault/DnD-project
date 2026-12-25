import { ClassName } from "~dtos/enums/class-name";
import { RestType } from "~dtos/enums/rest-type";

export interface TakeRestRequest {
  readonly restType: RestType;
  readonly hitDiceUsed: { className: ClassName; count: number }[];
  readonly hitPointsRecovered: number;
  readonly maxHitPoints: number;
}
