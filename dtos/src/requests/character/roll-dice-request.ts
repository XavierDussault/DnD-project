import { UpdateDiceGroupRequest } from "./update-dice-group-request";

export interface RollDiceRequest extends UpdateDiceGroupRequest {
  rollIndex: number;
}
