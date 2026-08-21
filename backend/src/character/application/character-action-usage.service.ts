import { FULLCASTER_SPELL_SLOTS } from '~dtos/constants/classes/spellSlots';
import { ClassName } from '~dtos/enums/class-name';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { SubClassName } from '~dtos/enums/subclass-name';
import { getAllFeatureOwners, getTrackingKey } from '~dtos/utils/actionsUtils';
import { getClassesAndSubclasses } from '~dtos/utils/classNameUtils';
import { resolve } from '~dtos/utils/commonUtils';
import { UpdateChargeRequest } from '../api/requests/update-charge-request';
import { Character, ResourceUsage, SpellSlotUsage } from '../domain/character';
import { getReferenceClass } from './character.utils';

const FULL_CASTERS = new Set([
  ClassName.BARD,
  ClassName.CLERIC,
  ClassName.DRUID,
  ClassName.SORCERER,
  ClassName.WIZARD,
]);
const HALF_CASTERS_ROUND_DOWN = new Set([ClassName.PALADIN, ClassName.RANGER]);
const HALF_CASTERS_ROUND_UP = new Set([ClassName.ARTIFICER]);
const THIRD_CASTER_SUBCLASSES = new Set([
  SubClassName.ELDRITCH_KNIGHT,
  SubClassName.ARCANE_TRICKSTER,
]);

export class CharacterActionUsageService {
  reconcileCharacterActionUsages(character: Character) {
    this.reconcileResourceUsages(character);
    this.reconcileSpellSlotUsages(character);
  }

  reconcileResourceUsages(character: Character) {
    const usesOwners = getAllFeatureOwners(character).filter(
      (owner) => owner.feature.uses,
    );

    const validEntries = new Map<string, SlotRecharge>();

    for (const owner of usesOwners) {
      const grants = owner.feature.actionGrants ?? [];
      const keys =
        grants.length > 0
          ? grants.map((g) => getTrackingKey(owner, g))
          : [getTrackingKey(owner)];

      for (const key of keys) {
        validEntries.set(
          key,
          resolve(owner.feature.uses, { ...character, hitDice: [], name: '' })
            ?.recharge,
        );
      }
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
    character.actionUsages = character.actionUsages.map((usage) =>
      usage.trackingId === updateRequest.trackingId
        ? { ...usage, chargeUsed: updateRequest.usedCharges }
        : usage,
    );
  }

  private reconcileSpellSlotUsages(character: Character) {
    const casterLevel = this.getSpellcastingCasterLevel(character);
    const warlockLevel = this.getPactMagicWarlockLevel(character);

    const spellcastingMax = this.getSpellcastingMaxSlots(casterLevel);
    const pactMagic = this.getPactMagicSlots(character, warlockLevel);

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

  private getSpellcastingCasterLevel(character: Character): number {
    const { characterClasses, subClasses } = getClassesAndSubclasses(character);

    const mainLevels = characterClasses.reduce(
      (sum, { characterClass, level }) => {
        if (FULL_CASTERS.has(characterClass.type)) {
          return sum + level;
        }
        if (HALF_CASTERS_ROUND_DOWN.has(characterClass.type)) {
          return sum + Math.floor(level / 2);
        }
        if (HALF_CASTERS_ROUND_UP.has(characterClass.type)) {
          return sum + Math.ceil(level / 2);
        }
        return sum;
      },
      0,
    );

    const subLevels = subClasses.reduce((sum, { characterClass, level }) => {
      if (THIRD_CASTER_SUBCLASSES.has(characterClass.name)) {
        return sum + Math.floor(level / 3);
      }
      return sum;
    }, 0);

    return mainLevels + subLevels;
  }

  private getPactMagicWarlockLevel(character: Character): number {
    const { characterClasses } = getClassesAndSubclasses(character);
    return (
      characterClasses.find(
        ({ characterClass }) => characterClass.type === ClassName.WARLOCK,
      )?.level ?? 0
    );
  }

  private getSpellcastingMaxSlots(casterLevel: number): Record<number, number> {
    if (casterLevel <= 0) {
      return {};
    }

    const result: Record<number, number> = {};
    for (const { level, values } of FULLCASTER_SPELL_SLOTS) {
      const slots = values[casterLevel - 1] ?? 0;
      if (slots > 0) {
        result[level] = slots;
      }
    }
    return result;
  }

  private getPactMagicSlots(
    character: Character,
    warlockLevel: number,
  ): { slotLevel: number; slotCount: number } | undefined {
    if (warlockLevel <= 0) {
      return undefined;
    }

    const { referenceClass: warlockClass } = getReferenceClass(
      character,
      ClassName.WARLOCK,
    );
    const spellsSlotsColumn = warlockClass?.table.columns.find(
      (c) => c.key === 'spellsSlots',
    );
    const slotLevelColumn = warlockClass?.table.columns.find(
      (c) => c.key === 'slotLevel',
    );

    const slotCount =
      (spellsSlotsColumn?.values[warlockLevel - 1] as number) ?? 0;
    const slotLevel =
      (slotLevelColumn?.values[warlockLevel - 1] as number) ?? 0;

    if (slotCount <= 0) {
      return undefined;
    }
    return { slotLevel, slotCount };
  }
}
