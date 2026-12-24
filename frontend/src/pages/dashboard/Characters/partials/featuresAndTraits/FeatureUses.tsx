import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import ChargesCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesCounter";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import {
  BackendFeatureOwner,
  getResolvedFeatureUses,
} from "~dtos/utils/actionsUtils";
import useLimitedUse from "../../hooks/useLimitedUse";

interface Props {
  readonly owner: BackendFeatureOwner;
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

interface FeatureUseItemProps {
  readonly action: ReturnType<typeof getResolvedFeatureUses>[number];
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

function FeatureUseItem({
  action,
  character,
  equippedItems,
  text,
  lang,
}: FeatureUseItemProps) {
  const { grant, limitedUse, trackingId } = action;
  const { chargeUsed, onChargeUpdated, numberOfUses } = useLimitedUse({
    character,
    equippedItems,
    trackingId,
    limitedUse,
  });

  return (
    <div>
      {grant && (
        <div>
          {`${lang === "en" ? grant.nameEn : grant.nameFr}: ${
            text.timeUnits[grant.actionTime]
          }`}
        </div>
      )}
      {limitedUse && (
        <div className="gap-1.25 flex flex-wrap items-center ">
          <div>{text.uses}</div>
          <div className="gap-1.25 flex items-center">
            <div className="inline-flex items-center align-middle font-bold">
              <ChargesCounter
                chargesAmount={numberOfUses}
                chargeUsed={chargeUsed}
                onChargeUpdated={onChargeUpdated}
                checkboxKeyPrefix={trackingId}
                text={text}
              />
            </div>
            {limitedUse.recharge !== SlotRecharge.NONE && (
              <>
                <div className="text-[#75838b]">/</div>
                <div>{text.slotRecharge[limitedUse.recharge]}</div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function FeatureUses({
  owner,
  character,
  equippedItems,
  text,
  lang,
}: Props) {
  const featureUses = useMemo(() => {
    return getResolvedFeatureUses(character, owner).map((action) => {
      return { ...action };
    });
  }, [character, owner]);

  if (featureUses.length === 0) {
    return null;
  }

  return (
    <div className="my-1.25 pt-1.25 ml-1 border-l-[3px] border-[#d8d8d8] pl-2">
      <div>
        {featureUses.map((action, index) => (
          <FeatureUseItem
            key={`${action.trackingId}-${action.grant?.nameEn ?? index}`}
            action={action}
            character={character}
            equippedItems={equippedItems}
            text={text}
            lang={lang}
          />
        ))}
      </div>
    </div>
  );
}
