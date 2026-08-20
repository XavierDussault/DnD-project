import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import ChargesCheckboxCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesCheckboxCounter";
import ChargesInputCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesInputCounter";
import { useCallback, useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { LimitedUse } from "~dtos/types/limited-use.type";
import useCharacter from "../../../../hooks/useCharacter";

interface Props {
  readonly limitedUse: LimitedUse;
  readonly trackingId: string;
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["actions"];
}

export default function LimitedUseSection({
  limitedUse,
  trackingId,
  character,
  equippedItems,
  text,
}: Props) {
  const { updateChargeUsage } = useCharacter(character.id);

  const chargeUsed = useMemo(
    () =>
      character.actionUsages.find((u) => u.trackingId === trackingId)
        ?.chargeUsed ?? 0,
    [character.actionUsages, trackingId],
  );

  const onChargeUpdated = useCallback(
    (newChargeUsed: number) =>
      updateChargeUsage({ trackingId, usedCharges: newChargeUsed }),
    [updateChargeUsage, trackingId],
  );

  const numberOfUses =
    typeof limitedUse.amount === "function"
      ? limitedUse.amount(character, equippedItems)
      : limitedUse.amount;

  return (
    <div className="mt-2.5 flex items-center border-t border-theme-1/60 pt-2.5">
      <div className="mr-1.25 font-roboto-condensed font-bold">
        {text.limitedUse}
      </div>
      {numberOfUses >= 10 ? (
        <ChargesInputCounter
          chargesAmount={numberOfUses}
          chargeUsed={chargeUsed}
          onChargeUpdated={onChargeUpdated}
          text={text}
        />
      ) : (
        <ChargesCheckboxCounter
          chargesAmount={numberOfUses}
          chargeUsed={chargeUsed}
          onChargeUpdated={onChargeUpdated}
          checkboxKeyPrefix={trackingId}
        />
      )}
    </div>
  );
}
