import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { UpdateSpellSlotsRequest } from '~dtos/requests/character/update-spell-slots-request';
import { LimitedUse } from '~dtos/types/limited-use.type';
import { getFeatureUsesByTrackingId } from '~dtos/utils/actionsUtils';
import { getChosenOptionUses } from '~dtos/utils/optionEffectsUtils';
import {
  getPactMagicSlots,
  getPactMagicWarlockLevel,
  getSpellcastingCasterLevel,
  getSpellcastingMaxSlots,
} from '~dtos/utils/spellcastingUtils';
import { UpdateChargeRequest } from '../api/requests/update-charge-request';
import { Character, ResourceUsage, SpellSlotUsage } from '../domain/character';

export class CharacterActionUsageService {
  reconcileCharacterActionUsages(character: Character) {
    this.reconcileResourceUsages(character);
    this.reconcileSpellSlotUsages(character);
  }

  reconcileResourceUsages(character: Character) {
    const existingByKey = new Map(
      character.actionUsages.map((u) => [u.trackingId, u]),
    );

    const reconciled: ResourceUsage[] = [];

    for (const [trackingId, { recharge }] of this.getTrackedUses(character)) {
      const existing = existingByKey.get(trackingId);
      reconciled.push({
        trackingId,
        chargeUsed: existing?.chargeUsed ?? 0,
        recharge,
      });
    }

    character.actionUsages = reconciled;
  }

  updateResourceUsage(
    character: Character,
    updateRequest: UpdateChargeRequest,
  ) {
    this.addMissingUsage(character, updateRequest.trackingId);

    character.actionUsages = character.actionUsages.map((usage) =>
      usage.trackingId === updateRequest.trackingId
        ? { ...usage, chargeUsed: updateRequest.usedCharges }
        : usage,
    );
  }

  updateSpellSlotsUsage(
    character: Character,
    updateRequest: UpdateSpellSlotsRequest,
  ) {
    const isTracked = character.spellSlotUsages.some(
      ({ poolType, spellLevel }) =>
        poolType === updateRequest.poolType &&
        spellLevel === updateRequest.spellLevel,
    );
    if (!isTracked) {
      this.addMissingSpellSlotUsages(character);
    }

    character.spellSlotUsages = character.spellSlotUsages.map((usage) =>
      usage.poolType === updateRequest.poolType &&
      usage.spellLevel === updateRequest.spellLevel
        ? { ...usage, slotsUsed: updateRequest.usedSlots }
        : usage,
    );
  }

  private getTrackedUses(character: Character): Map<string, LimitedUse> {
    const featureUses = getFeatureUsesByTrackingId({
      ...character,
      hitDice: [],
      name: '',
    });
    const optionUses = getChosenOptionUses(character).map(
      ({ trackingId, limitedUse }) => [trackingId, limitedUse] as const,
    );

    return new Map([...featureUses, ...optionUses]);
  }

  private addMissingUsage(character: Character, trackingId: string) {
    const isTracked = character.actionUsages.some(
      (usage) => usage.trackingId === trackingId,
    );
    if (isTracked) {
      return;
    }

    const limitedUse = this.getTrackedUses(character).get(trackingId);
    if (limitedUse) {
      character.actionUsages = [
        ...character.actionUsages,
        { trackingId, recharge: limitedUse.recharge, chargeUsed: 0 },
      ];
    }
  }

  private addMissingSpellSlotUsages(character: Character) {
    const trackedUsages = character.spellSlotUsages;
    this.reconcileSpellSlotUsages(character);

    const missingUsages = character.spellSlotUsages.filter(
      ({ poolType, spellLevel }) =>
        !trackedUsages.some(
          (usage) =>
            usage.poolType === poolType && usage.spellLevel === spellLevel,
        ),
    );
    character.spellSlotUsages = [...trackedUsages, ...missingUsages];
  }

  private reconcileSpellSlotUsages(character: Character) {
    const characterDto = { ...character, hitDice: [], name: '' };
    const casterLevel = getSpellcastingCasterLevel(characterDto);
    const warlockLevel = getPactMagicWarlockLevel(characterDto);

    const spellcastingMax = getSpellcastingMaxSlots(casterLevel);
    const pactMagic = getPactMagicSlots(characterDto, warlockLevel);

    const validEntries = new Map<
      string,
      { poolType: SpellSlotPoolType; spellLevel: number; max: number }
    >();

    for (const [levelStr, max] of Object.entries(spellcastingMax)) {
      const spellLevel = Number(levelStr);
      validEntries.set(`${SpellSlotPoolType.SPELLCASTING}:${spellLevel}`, {
        poolType: SpellSlotPoolType.SPELLCASTING,
        spellLevel,
        max,
      });
    }

    if (pactMagic) {
      validEntries.set(
        `${SpellSlotPoolType.PACT_MAGIC}:${pactMagic.slotLevel}`,
        {
          poolType: SpellSlotPoolType.PACT_MAGIC,
          spellLevel: pactMagic.slotLevel,
          max: pactMagic.slotCount,
        },
      );
    }

    const existingByKey = new Map(
      character.spellSlotUsages.map((u) => [
        `${u.poolType}:${u.spellLevel}`,
        u,
      ]),
    );

    const reconciled: SpellSlotUsage[] = [];
    for (const [key, entry] of validEntries) {
      const existing = existingByKey.get(key);
      reconciled.push({
        poolType: entry.poolType,
        spellLevel: entry.spellLevel,
        slotsUsed: Math.min(existing?.slotsUsed ?? 0, entry.max),
        recharge:
          entry.poolType === SpellSlotPoolType.SPELLCASTING
            ? SlotRecharge.LONG_REST
            : SlotRecharge.SHORT_REST,
      });
    }

    character.spellSlotUsages = reconciled;
  }
}
