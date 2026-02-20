import { AddItemRequest } from "./add-item-request";
import { UpdateCurrencyRequest } from "./update-currency-request";
import { UpdatePossessionsRequest } from "./update-possessions-request";

export  interface AddStartingEquipmentRequest {
  items: AddItemRequest[];
  gold: UpdateCurrencyRequest;
  possessions: UpdatePossessionsRequest;
}
