import { useCallback, useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { LimitedUse } from "~dtos/types/limited-use.type";
import useCharacter from "./useCharacter";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly trackingId: string;
  readonly limitedUse?: LimitedUse;
}

export default function useLimitedUse({
  character,
  equippedItems,
  trackingId,
  limitedUse,
}: Props) {
  const { updateChargeUsage } = useCharacter(character.id);

  const chargeUsed = useMemo(
    () =>
      character.actionUsages.find((usage) => usage.trackingId === trackingId)
        ?.chargeUsed ?? 0,
    [character.actionUsages, trackingId],
  );

  const onChargeUpdated = useCallback(
    (newChargeUsed: number) =>
      updateChargeUsage({ trackingId, usedCharges: newChargeUsed }),
    [trackingId, updateChargeUsage],
  );

  const numberOfUses = useMemo(() => {
    if (!limitedUse) {
      return 0;
    }

    return typeof limitedUse.amount === "function"
      ? limitedUse.amount(character, equippedItems)
      : limitedUse.amount;
  }, [character, equippedItems, limitedUse]);

  return { chargeUsed, onChargeUpdated, numberOfUses };
}
