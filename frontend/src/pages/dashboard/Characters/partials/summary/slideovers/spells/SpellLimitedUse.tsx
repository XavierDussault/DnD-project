import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import ChargesCheckboxCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesCheckboxCounter";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { SpellAvailability } from "@/pages/dashboard/Characters/utils/spellsUtils";
import { Character } from "~dtos/dto/character-dto";
import { SpellAttackSource } from "../../../actions/attackTable/SpellAttack";

interface Props {
  readonly character: Character;
  readonly spellSource: SpellAttackSource;
  readonly availability: SpellAvailability;
  readonly text: SpellCardText["description"]["spellCasting"];
}

export default function SpellLimitedUse({
  character,
  spellSource: { featureSpellConfig, sourceEquipment },
  availability: { maxCharges = 0, remainingCharges = 0 },
  text,
}: Props) {
  const { updateChargeUsage } = useCharacter(character.id);

  const optionConfig =
    featureSpellConfig?.kind === "pactSlot" ? featureSpellConfig : undefined;
  const trackingId = optionConfig?.trackingId;
  const recharge = (optionConfig?.limitedUse ?? sourceEquipment?.uses)
    ?.recharge;

  if (!recharge) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm leading-none">
      {`${maxCharges} ${maxCharges === 1 ? text.charge : text.charges}, ${
        text.recharge
      }: ${text.slotRecharge[recharge]}`}
      {trackingId && (
        <ChargesCheckboxCounter
          chargesAmount={maxCharges}
          chargeUsed={maxCharges - remainingCharges}
          onChargeUpdated={(usedCharges) =>
            updateChargeUsage({ trackingId, usedCharges })
          }
          checkboxKeyPrefix={trackingId}
        />
      )}
    </div>
  );
}
