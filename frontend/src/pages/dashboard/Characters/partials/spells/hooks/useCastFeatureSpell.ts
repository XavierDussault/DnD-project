import { useCallback } from "react";
import { Character } from "~dtos/dto/character-dto";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import useCharacter from "../../../hooks/useCharacter";
import { getFeatureSpellCost } from "../../../utils/featureSpellUtils";
import {
  getNextPoolUsage,
  SpellAvailability,
} from "../../../utils/spellsUtils";
import { SpellAttackSource } from "../../actions/attackTable/SpellAttack";

export function useCastFeatureSpell(
  character: Character,
  spellLevel: number,
  pactMagic: SpellAvailability,
) {
  const { updateChargeUsage, updateSpellSlotsUsage } = useCharacter(
    character.id,
  );

  return useCallback(
    (
      { spell, featureSpellConfig }: SpellAttackSource,
      { maxCharges = 0, remainingCharges = 0 }: SpellAvailability,
    ) => {
      const trackingId = featureSpellConfig?.trackingId;
      if (!trackingId) {
        return;
      }

      const usedCharges =
        maxCharges -
        remainingCharges +
        getFeatureSpellCost(featureSpellConfig, spell, spellLevel);
      const spendCharges = () => updateChargeUsage({ trackingId, usedCharges });

      if (featureSpellConfig.kind === "pactSlot") {
        updateSpellSlotsUsage(
          {
            spellLevel,
            poolType: SpellSlotPoolType.PACT_MAGIC,
            usedSlots: getNextPoolUsage(pactMagic),
          },
          { onSuccess: spendCharges },
        );
      } else {
        spendCharges();
      }
    },
    [pactMagic, spellLevel, updateChargeUsage, updateSpellSlotsUsage],
  );
}
