import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { UpdateSpellSlotsRequest } from '~dtos/requests/character/update-spell-slots-request';
import {
  getAllFeatureOwners,
  getOwnerFeature,
  getTrackingKey,
} from '~dtos/utils/actionsUtils';
import { resolve } from '~dtos/utils/commonUtils';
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
    const characterDto = { ...character, hitDice: [], name: '' };
    const owners = getAllFeatureOwners(character);

    const validEntries = new Map<string, SlotRecharge>();

    for (const owner of owners) {
      const feature = getOwnerFeature(owner);
      const resolvedUses = resolve(feature.uses, characterDto);
      if (resolvedUses) {
        const grants = feature.actionGrants ?? [];

        const keys =
          grants.length > 0
            ? grants
                .filter((g) => g.sharedResourceId)
                .map((g) => getTrackingKey(owner, g))
            : [getTrackingKey(owner)];

        for (const key of keys) {
          validEntries.set(key, resolvedUses.recharge);
        }
      }
    }

    for (const { trackingId, limitedUse } of getChosenOptionUses(character)) {
      validEntries.set(trackingId, limitedUse.recharge);
    }

    const existingByKey = new Map(
      character.actionUsages.map((u) => [u.trackingId, u]),
    );

    const reconciled: ResourceUsage[] = [];

    for (const [trackingId, recharge] of validEntries) {
      const existing = existingByKey.get(trackingId);
      reconciled.push(existing ?? { trackingId, recharge, chargeUsed: 0 });
    }

    character.actionUsages = reconciled;
  }

  updateResourceUsage(
    character: Character,
    updateRequest: UpdateChargeRequest,
  ) {
    this.addMissingOptionUsage(character, updateRequest.trackingId);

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
    character.spellSlotUsages = character.spellSlotUsages.map((usage) =>
      usage.poolType === updateRequest.poolType &&
      usage.spellLevel === updateRequest.spellLevel
        ? { ...usage, slotsUsed: updateRequest.usedSlots }
        : usage,
    );
  }

  private addMissingOptionUsage(character: Character, trackingId: string) {
    const isTracked = character.actionUsages.some(
      (usage) => usage.trackingId === trackingId,
    );
    if (isTracked) {
      return;
    }

    const optionUse = getChosenOptionUses(character).find(
      (use) => use.trackingId === trackingId,
    );
    if (optionUse) {
      character.actionUsages = [
        ...character.actionUsages,
        {
          trackingId,
          recharge: optionUse.limitedUse.recharge,
          chargeUsed: 0,
        },
      ];
    }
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
