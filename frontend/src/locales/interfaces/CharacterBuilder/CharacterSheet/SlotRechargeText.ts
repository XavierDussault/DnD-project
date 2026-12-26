import { SlotRecharge } from "~dtos/enums/slot-recharge";

type SlotRechargeText = {
  [key in SlotRecharge]: string;
};

export default SlotRechargeText;
