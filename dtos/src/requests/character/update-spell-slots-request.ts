import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";

export interface UpdateSpellSlotsRequest {
  readonly poolType: SpellSlotPoolType;
  readonly spellLevel: number;
  readonly usedSlots: number;
}
