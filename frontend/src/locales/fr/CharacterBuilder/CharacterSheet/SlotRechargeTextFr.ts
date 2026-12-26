import SlotRechargeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SlotRechargeText";
import { SlotRecharge } from "~dtos/enums/slot-recharge";

export const SlotRechargeTextFr: SlotRechargeText = {
  [SlotRecharge.NONE]: "Aucun",
  [SlotRecharge.SHORT_REST]: "Repos court",
  [SlotRecharge.LONG_REST]: "Repos long",
  [SlotRecharge.DAY]: "Jour",
};
