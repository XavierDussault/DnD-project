// ~dtos/utils/weaponNotesUtils.ts
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem } from "~dtos/dto/inventory";
import { LimitedUse } from "~dtos/types/limited-use.type";

export function resolveCharges(
  uses: LimitedUse | undefined,
  chargeUsed: number,
  character: Character,
  equippedItems: EquipmentItem[],
): { remaining: number; total: number } | undefined {
  if (!uses) {
    return undefined;
  }

  const total =
    typeof uses.amount === "function"
      ? uses.amount(character, equippedItems)
      : uses.amount;

  return { remaining: Math.max(0, total - chargeUsed), total };
}
