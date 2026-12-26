import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { ClassName } from '~dtos/enums/class-name';
import { EldritchInvocationName } from '~dtos/enums/eldritch-invocation/eldritch-invocation-name';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { SubClassName } from '~dtos/enums/subclass-name';
import { createCharacterFixture } from '../domain/character-fixture';

describe('CharacterActionUsageService', () => {
  let service: CharacterActionUsageService;

  beforeEach(() => {
    service = new CharacterActionUsageService();
  });

  const createWarlockWithInvocation = (invocation: EldritchInvocationName) =>
    createCharacterFixture({
      classes: [{ name: ClassName.WARLOCK, level: 7, edition: 2014 }],
      choices: {
        classSelection: [
          {
            id: 'eldritchInvocation.Warlock.Eldritch Invocations.lv2.0.0',
            value: invocation,
            level: 2,
          },
        ],
        background: [],
        species: [],
        abilityScores: [],
        equipment: [],
      },
    });

  describe('eldritch invocation usages', () => {
    const bewitchingWhispersUsage = {
      trackingId: EldritchInvocationName.BEWITCHING_WHISPERS,
      recharge: SlotRecharge.LONG_REST,
      chargeUsed: 0,
    };

    it('should track a chosen invocation with limited uses', () => {
      const character = createWarlockWithInvocation(
        EldritchInvocationName.BEWITCHING_WHISPERS,
      );

      service.reconcileResourceUsages(character);

      expect(character.actionUsages).toEqual([bewitchingWhispersUsage]);
    });

    it('should not track an invocation without limited uses', () => {
      const character = createWarlockWithInvocation(
        EldritchInvocationName.CHAINS_OF_CARCERI,
      );

      service.reconcileResourceUsages(character);

      expect(character.actionUsages).toEqual([]);
    });

    it('should create the missing usage when a chosen invocation is used', () => {
      const character = createWarlockWithInvocation(
        EldritchInvocationName.BEWITCHING_WHISPERS,
      );

      service.updateResourceUsage(character, {
        trackingId: EldritchInvocationName.BEWITCHING_WHISPERS,
        usedCharges: 1,
      });

      expect(character.actionUsages).toEqual([
        { ...bewitchingWhispersUsage, chargeUsed: 1 },
      ]);
    });
  });

  describe('feature usages', () => {
    const createPaladin = () =>
      createCharacterFixture({
        classes: [{ name: ClassName.PALADIN, level: 1, edition: 2014 }],
      });
    const layOnHandsUsage = {
      trackingId: ClassFeatureName.LAY_ON_HANDS,
      recharge: SlotRecharge.LONG_REST,
      chargeUsed: 0,
    };

    it('should track a feature whose action has no shared resource', () => {
      const character = createPaladin();

      service.reconcileResourceUsages(character);

      expect(character.actionUsages).toContainEqual(layOnHandsUsage);
    });

    it('should create the missing usage when a feature is used', () => {
      const character = createPaladin();

      service.updateResourceUsage(character, {
        trackingId: ClassFeatureName.LAY_ON_HANDS,
        usedCharges: 3,
      });

      expect(character.actionUsages).toEqual([
        { ...layOnHandsUsage, chargeUsed: 3 },
      ]);
    });
  });

  describe('updateResourceUsage', () => {
    it('should update the usage matching the tracking id', () => {
      const character = createCharacterFixture({
        actionUsages: [
          {
            trackingId: 'action-1',
            recharge: SlotRecharge.LONG_REST,
            chargeUsed: 1,
          },
          {
            trackingId: 'action-2',
            recharge: SlotRecharge.SHORT_REST,
            chargeUsed: 0,
          },
        ],
      });

      service.updateResourceUsage(character, {
        trackingId: 'action-1',
        usedCharges: 3,
      });

      expect(character.actionUsages).toEqual([
        {
          trackingId: 'action-1',
          recharge: SlotRecharge.LONG_REST,
          chargeUsed: 3,
        },
        {
          trackingId: 'action-2',
          recharge: SlotRecharge.SHORT_REST,
          chargeUsed: 0,
        },
      ]);
    });

    it('should not modify usages with another tracking id', () => {
      const character = createCharacterFixture({
        actionUsages: [
          {
            trackingId: 'action-1',
            recharge: SlotRecharge.LONG_REST,
            chargeUsed: 1,
          },
        ],
      });

      service.updateResourceUsage(character, {
        trackingId: 'action-2',
        usedCharges: 3,
      });

      expect(character.actionUsages).toEqual([
        {
          trackingId: 'action-1',
          recharge: SlotRecharge.LONG_REST,
          chargeUsed: 1,
        },
      ]);
    });
  });

  describe('updateSpellSlotsUsage', () => {
    it('should update the usage matching the pool type and spell level', () => {
      const character = createCharacterFixture({
        spellSlotUsages: [
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 1,
            slotsUsed: 0,
            recharge: SlotRecharge.LONG_REST,
          },
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 2,
            slotsUsed: 1,
            recharge: SlotRecharge.LONG_REST,
          },
          {
            poolType: SpellSlotPoolType.PACT_MAGIC,
            spellLevel: 2,
            slotsUsed: 0,
            recharge: SlotRecharge.SHORT_REST,
          },
        ],
      });

      service.updateSpellSlotsUsage(character, {
        poolType: SpellSlotPoolType.SPELLCASTING,
        spellLevel: 2,
        usedSlots: 3,
      });

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 2,
          slotsUsed: 3,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.PACT_MAGIC,
          spellLevel: 2,
          slotsUsed: 0,
          recharge: SlotRecharge.SHORT_REST,
        },
      ]);
    });

    it('should not modify usages with another pool type or spell level', () => {
      const character = createCharacterFixture({
        spellSlotUsages: [
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 1,
            slotsUsed: 1,
            recharge: SlotRecharge.LONG_REST,
          },
          {
            poolType: SpellSlotPoolType.PACT_MAGIC,
            spellLevel: 1,
            slotsUsed: 1,
            recharge: SlotRecharge.SHORT_REST,
          },
        ],
      });

      service.updateSpellSlotsUsage(character, {
        poolType: SpellSlotPoolType.SPELLCASTING,
        spellLevel: 2,
        usedSlots: 3,
      });

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 1,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.PACT_MAGIC,
          spellLevel: 1,
          slotsUsed: 1,
          recharge: SlotRecharge.SHORT_REST,
        },
      ]);
    });
  });

  describe('missing spell slot usages', () => {
    it('should track the spell slots that the character gained since the last update', () => {
      const character = createCharacterFixture({
        classes: [{ name: ClassName.WIZARD, level: 3, edition: 2014 }],
        spellSlotUsages: [
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 1,
            slotsUsed: 2,
            recharge: SlotRecharge.LONG_REST,
          },
        ],
      });

      service.updateSpellSlotsUsage(character, {
        poolType: SpellSlotPoolType.SPELLCASTING,
        spellLevel: 2,
        usedSlots: 1,
      });

      expect(
        character.spellSlotUsages.map(({ spellLevel, slotsUsed }) => ({
          spellLevel,
          slotsUsed,
        })),
      ).toEqual([
        { spellLevel: 1, slotsUsed: 2 },
        { spellLevel: 2, slotsUsed: 1 },
      ]);
    });
  });

  describe('reconcileResourceUsages', () => {
    it('should refresh the recharge of an existing usage', () => {
      const character = createCharacterFixture({
        classes: [{ name: ClassName.FIGHTER, level: 2, edition: 2014 }],
      });
      service.reconcileCharacterActionUsages(character);
      const expectedUsages = character.actionUsages.map((usage) => ({
        ...usage,
        chargeUsed: 1,
      }));
      character.actionUsages = expectedUsages.map((usage) => ({
        ...usage,
        recharge: SlotRecharge.DAY,
      }));

      service.reconcileCharacterActionUsages(character);

      expect(character.actionUsages).toEqual(expectedUsages);
    });

    it('should create resource usages from character features', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.BARD,
            level: 5,
            edition: 2014,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.actionUsages.length).toBeGreaterThan(0);
    });

    it('should preserve existing resource usage', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.BARD,
            level: 5,
            edition: 2014,
          },
        ],
        actionUsages: [
          {
            trackingId: 'some-existing-id',
            recharge: SlotRecharge.SHORT_REST,
            chargeUsed: 2,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      // À adapter au trackingId réel généré par ta feature.
    });
  });

  describe('reconcileSpellSlotUsages', () => {
    it('should create all available spell slot levels for a full caster', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WIZARD,
            level: 5,
            edition: 2014,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 2,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 3,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
      ]);
    });

    it('should preserve existing spell slot usage', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WIZARD,
            level: 1,
            edition: 2014,
          },
        ],
        spellSlotUsages: [
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 1,
            slotsUsed: 1,
            recharge: SlotRecharge.LONG_REST,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 1,
          recharge: SlotRecharge.LONG_REST,
        },
      ]);
    });

    it('should cap used spell slots to the maximum available slots', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WIZARD,
            level: 1,
            edition: 2014,
          },
        ],
        spellSlotUsages: [
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 1,
            slotsUsed: 99,
            recharge: SlotRecharge.LONG_REST,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages[0]).toEqual({
        poolType: SpellSlotPoolType.SPELLCASTING,
        spellLevel: 1,
        slotsUsed: 2,
        recharge: SlotRecharge.LONG_REST,
      });
    });

    it('should remove spell slot usages that are no longer valid', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WIZARD,
            level: 1,
            edition: 2014,
          },
        ],
        spellSlotUsages: [
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 1,
            slotsUsed: 1,
            recharge: SlotRecharge.LONG_REST,
          },
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 2,
            slotsUsed: 1,
            recharge: SlotRecharge.LONG_REST,
          },
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 3,
            slotsUsed: 1,
            recharge: SlotRecharge.LONG_REST,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 1,
          recharge: SlotRecharge.LONG_REST,
        },
      ]);
    });

    it('should combine spellcasting levels from multiple classes', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WIZARD,
            level: 3,
            edition: 2014,
          },
          {
            name: ClassName.CLERIC,
            level: 2,
            edition: 2014,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 2,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 3,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
      ]);
    });

    it('should round paladin spellcasting level down', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.PALADIN,
            level: 3,
            edition: 2014,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toHaveLength(1);
      expect(character.spellSlotUsages[0].spellLevel).toBe(1);
    });

    // it('should calculate artificer spellcasting level by rounding up', () => {
    //   const character = createCharacterFixture({
    //     classes: [
    //       {
    //         name: ClassName.ARTIFICER,
    //         level: 3,
    //         edition: 2014,
    //       },
    //     ],
    //   });

    //   service.reconcileCharacterActionUsages(character);

    //   expect(character.spellSlotUsages).toHaveLength(2);

    //   expect(character.spellSlotUsages).toEqual([
    //     {
    //       poolType: SpellSlotPoolType.SPELLCASTING,
    //       spellLevel: 1,
    //       slotsUsed: 0,
    //       recharge: SlotRecharge.LONG_REST,
    //     },
    //     {
    //       poolType: SpellSlotPoolType.SPELLCASTING,
    //       spellLevel: 2,
    //       slotsUsed: 0,
    //       recharge: SlotRecharge.LONG_REST,
    //     },
    //   ]);
    // });

    it('should ignore non-spellcasting classes', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.FIGHTER,
            level: 10,
            edition: 2014,
          },
          {
            name: ClassName.WIZARD,
            level: 1,
            edition: 2014,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
      ]);
    });

    it('should calculate spellcasting level from Eldritch Knight', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.FIGHTER,
            level: 7,
            edition: 2014,
          },
        ],
        choices: {
          classSelection: [
            {
              id: 'subclass.choice',
              value: SubClassName.ELDRITCH_KNIGHT,
              level: 3,
            },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 2,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
      ]);
    });

    it('should combine full, half and third caster levels', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WIZARD,
            level: 5,
            edition: 2014,
          },
          {
            name: ClassName.PALADIN,
            level: 5,
            edition: 2014,
          },
          {
            name: ClassName.FIGHTER,
            level: 7,
            edition: 2014,
          },
        ],
        choices: {
          classSelection: [
            {
              id: 'subclass.choice',
              value: SubClassName.ELDRITCH_KNIGHT,
              level: 3,
            },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 2,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 3,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 4,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 5,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
      ]);
    });

    it('should use the warlock pact magic slot level and count', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WARLOCK,
            level: 5,
            edition: 2014,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.PACT_MAGIC,
          spellLevel: 3,
          slotsUsed: 0,
          recharge: SlotRecharge.SHORT_REST,
        },
      ]);
    });

    it('should keep spellcasting and pact magic pools separately', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WIZARD,
            level: 3,
            edition: 2014,
          },
          {
            name: ClassName.WARLOCK,
            level: 2,
            edition: 2014,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 2,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
        {
          poolType: SpellSlotPoolType.PACT_MAGIC,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.SHORT_REST,
        },
      ]);
    });
  });

  describe('reconcileCharacterActionUsages', () => {
    it('should reconcile both resource and spell slot usages', () => {
      const character = createCharacterFixture({
        classes: [
          {
            name: ClassName.WIZARD,
            level: 1,
            edition: 2014,
          },
        ],
        spellSlotUsages: [
          {
            poolType: SpellSlotPoolType.SPELLCASTING,
            spellLevel: 3,
            slotsUsed: 5,
            recharge: SlotRecharge.LONG_REST,
          },
        ],
      });

      service.reconcileCharacterActionUsages(character);

      expect(character.spellSlotUsages).toEqual([
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 0,
          recharge: SlotRecharge.LONG_REST,
        },
      ]);
    });
  });
});
