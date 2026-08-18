import SlotRechargeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SlotRechargeText";
import { SlotRecharge } from "~dtos/enums/slot-recharge";

export const SlotRechargeTextEn: SlotRechargeText = {
  [SlotRecharge.NONE]: SlotRecharge.NONE,
  [SlotRecharge.SHORT_REST]: SlotRecharge.SHORT_REST,
  [SlotRecharge.LONG_REST]: SlotRecharge.LONG_REST,
  [SlotRecharge.DAY]: SlotRecharge.DAY,
};
