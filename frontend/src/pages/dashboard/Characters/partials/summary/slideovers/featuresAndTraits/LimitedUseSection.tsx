import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import ChargesCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesCounter";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { LimitedUse } from "~dtos/types/limited-use.type";
import useLimitedUse from "../../../../hooks/useLimitedUse";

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
  const { chargeUsed, onChargeUpdated, numberOfUses } = useLimitedUse({
    character,
    equippedItems,
    trackingId,
    limitedUse,
  });

  return (
    <div className="mt-2.5 flex items-center border-t border-theme-1/60 pt-2.5">
      <div className="mr-1.25 font-roboto-condensed font-bold">
        {text.limitedUse}
      </div>
      <ChargesCounter
        chargesAmount={numberOfUses}
        chargeUsed={chargeUsed}
        onChargeUpdated={onChargeUpdated}
        checkboxKeyPrefix={trackingId}
        text={text}
      />
    </div>
  );
}
