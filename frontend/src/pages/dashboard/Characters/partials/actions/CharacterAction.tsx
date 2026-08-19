import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import ChargesCheckboxCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesCheckboxCounter";
import ChargesInputCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesInputCounter";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { ResolvedAction } from "~dtos/utils/actionsUtils";
import useCharacter from "../../hooks/useCharacter";
import { useFeatureAndTraitsSlideover } from "../summary/slideovers/featuresAndTraits/useFeatureAndTraitsSlideover";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly action: ResolvedAction;
  readonly lang: string;
  readonly text: CharacterSheetText["actions"];
}

export default function CharacterAction({
  character,
  equippedItems,
  action,
  lang,
  text,
}: Props) {
  const { grant, trackingId, limitedUse } = action;

  const openSlideover = useFeatureAndTraitsSlideover({
    action,
    character,
    equippedItems,
    lang,
    text,
  });

  const { updateChargeUsage } = useCharacter(character.id);

  const chargeUsed = useMemo(
    () =>
      character.actionUsages.find((u) => u.trackingId === trackingId)
        ?.chargeUsed ?? 0,
    [character.actionUsages, trackingId],
  );

  const onChargeUpdated = (newChargeUsed: number) => {
    updateChargeUsage({ trackingId, usedCharges: newChargeUsed });
  };

  const numberOfUses = useMemo(() => {
    if (!limitedUse) {
      return 0;
    }
    return typeof limitedUse.amount === "function"
      ? limitedUse.amount(character, equippedItems)
      : limitedUse.amount;
  }, [character, equippedItems, limitedUse]);

  const actionDescription = useMemo(() => {
    const description =
      lang === "en" ? grant.shortDescriptionEn : grant.shortDescriptionFr;
    return typeof description === "function"
      ? description(character)
      : description;
  }, [grant, character, lang]);

  return (
    <div
      className="mb-4 cursor-pointer"
      onClick={openSlideover}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openSlideover)}
    >
      <div className="mb-3 cursor-pointer">
        <div className="font-roboto-condensed font-bold leading-[1.2]">
          {lang === "en" ? grant.nameEn : grant.nameFr}
        </div>
        <Paragraph
          paragraph={{ content: [actionDescription] }}
          contentClassName="text-xs my-1.25!"
        />
        {limitedUse && (
          <div className="gap-1.25 flex items-center">
            <div className="aligh-center flex items-center font-bold">
              {numberOfUses >= 10 ? (
                numberOfUses
              ) : (
                <ChargesCheckboxCounter
                  chargesAmount={numberOfUses}
                  chargeUsed={chargeUsed}
                  onChargeUpdated={onChargeUpdated}
                  checkboxKeyPrefix={trackingId}
                />
              )}
            </div>
            {limitedUse.recharge !== SlotRecharge.NONE && (
              <>
                <div className="text-[#75838b]">/</div>
                <div>{text.slotRecharge[limitedUse.recharge]}</div>
              </>
            )}
          </div>
        )}
        {numberOfUses >= 10 && (
          <>
            <span className="mr-1.25">{text.current}:</span>
            <ChargesInputCounter
              chargesAmount={numberOfUses}
              chargeUsed={chargeUsed}
              onChargeUpdated={onChargeUpdated}
              text={text}
            />
          </>
        )}
      </div>
    </div>
  );
}
