import { BadRequestException } from '@nestjs/common';
import { CharacterRestService } from 'src/character/application/character-rest.service';
import { CharacterAssembler } from 'src/character/application/assemblers/character.assembler';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { CharacterSheetService } from 'src/characterSheet/application/characterSheet.service';
import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { ClassName } from '~dtos/enums/class-name';
import { RestType } from '~dtos/enums/rest-type';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { TakeRestRequest } from '~dtos/requests/character/take-rest-request';

const LONG_REST_REQUEST: TakeRestRequest = {
  restType: RestType.LONG,
  hitDiceUsed: [],
  hitPointsRecovered: 0,
  maxHitPoints: 25,
};

describe('CharacterRestService', () => {
  let character;
  let characterSheet: CharacterSheet;
  let service: CharacterRestService;
  let repository;
  let sheetService;

  beforeEach(() => {
    character = createCharacterFixture({
      classes: [{ name: ClassName.BARD, level: 2, edition: 2014 }],
      hitDiceUsed: [{ className: ClassName.BARD, count: 1 }],
      actionUsages: [
        {
          trackingId: 'short',
          chargeUsed: 2,
          recharge: SlotRecharge.SHORT_REST,
        },
        { trackingId: 'long', chargeUsed: 1, recharge: SlotRecharge.LONG_REST },
        { trackingId: 'day', chargeUsed: 3, recharge: SlotRecharge.DAY },
      ],
      spellSlotUsages: [
        {
          poolType: SpellSlotPoolType.PACT_MAGIC,
          spellLevel: 1,
          slotsUsed: 2,
          recharge: SlotRecharge.SHORT_REST,
        },
        {
          poolType: SpellSlotPoolType.SPELLCASTING,
          spellLevel: 1,
          slotsUsed: 1,
          recharge: SlotRecharge.LONG_REST,
        },
      ],
    });
    characterSheet = {
      id: 'character-sheet-id',
      characterId: character.id,
      hitPoints: {
        currentHP: 16,
        temporaryHP: 0,
        maxHpModifier: 0,
        deathSaves: { success: 1, failure: 2 },
      },
      conditions: { exhaustionLevel: 2 },
    } as CharacterSheet;
    repository = {
      findById: jest.fn().mockResolvedValue(character),
      save: jest.fn().mockImplementation(async (value) => value),
    };
    sheetService = {
      findCharacterSheetById: jest.fn().mockResolvedValue(characterSheet),
      updateCharacterSheet: jest
        .fn()
        .mockImplementation(async (_id, request) => ({
          ...characterSheet,
          hitPoints: {
            ...characterSheet.hitPoints,
            ...request.hitPoints,
          },
          conditions: {
            ...characterSheet.conditions,
            ...request.conditions,
          },
        })),
    };
    const assembler = { toDto: jest.fn((value) => value) };
    service = new CharacterRestService(
      repository as unknown as CharacterRepository,
      sheetService as unknown as CharacterSheetService,
      assembler as unknown as CharacterAssembler,
    );
  });

  it('spends Hit Dice and recharges only short-rest resources on a short rest', async () => {
    const request: TakeRestRequest = {
      restType: RestType.SHORT,
      hitDiceUsed: [{ className: ClassName.BARD, count: 1 }],
      hitPointsRecovered: 8,
      maxHitPoints: 20,
    };

    const result = await service.takeRest(character.id, request);

    expect(result.character.hitDiceUsed).toEqual([
      { className: ClassName.BARD, count: 2 },
    ]);
    expect(result.character.actionUsages).toEqual([
      { trackingId: 'short', chargeUsed: 0, recharge: SlotRecharge.SHORT_REST },
      { trackingId: 'long', chargeUsed: 1, recharge: SlotRecharge.LONG_REST },
      { trackingId: 'day', chargeUsed: 3, recharge: SlotRecharge.DAY },
    ]);
    expect(
      result.character.spellSlotUsages.map(({ slotsUsed }) => slotsUsed),
    ).toEqual([0, 1]);
    expect(result.characterSheet.hitPoints.currentHP).toBe(20);
  });

  it('restores HP, Hit Dice, charges, and exhaustion on a long rest', async () => {
    const result = await service.takeRest(character.id, LONG_REST_REQUEST);

    expect(result.character.hitDiceUsed).toEqual([]);
    expect(
      result.character.actionUsages.map(({ chargeUsed }) => chargeUsed),
    ).toEqual([0, 0, 3]);
    expect(
      result.character.spellSlotUsages.map(({ slotsUsed }) => slotsUsed),
    ).toEqual([0, 0]);
    expect(result.characterSheet.hitPoints).toMatchObject({
      currentHP: 25,
      maxHpModifier: 0,
      deathSaves: { success: 0, failure: 0 },
    });
    expect(result.characterSheet.conditions.exhaustionLevel).toBe(1);
  });

  it('regains only half of the total Hit Dice on a long rest, largest dice first', async () => {
    character.classes = [
      { name: ClassName.WIZARD, level: 3, edition: 2014 },
      { name: ClassName.BARBARIAN, level: 3, edition: 2014 },
    ];
    character.hitDiceUsed = [
      { className: ClassName.WIZARD, count: 3 },
      { className: ClassName.BARBARIAN, count: 2 },
    ];

    const result = await service.takeRest(character.id, LONG_REST_REQUEST);

    expect(result.character.hitDiceUsed).toEqual([
      { className: ClassName.WIZARD, count: 2 },
    ]);
  });

  it('removes temporary hit points on a long rest', async () => {
    characterSheet.hitPoints.temporaryHP = 7;

    const result = await service.takeRest(character.id, LONG_REST_REQUEST);

    expect(result.characterSheet.hitPoints.temporaryHP).toBe(0);
  });

  it('considers a character without current hit points as unharmed', async () => {
    characterSheet.hitPoints.currentHP = null;

    const result = await service.takeRest(character.id, LONG_REST_REQUEST);

    expect(result.characterSheet.hitPoints.currentHP).toBe(
      LONG_REST_REQUEST.maxHitPoints,
    );
  });

  it('rejects spending more Hit Dice than the character has', async () => {
    const request: TakeRestRequest = {
      restType: RestType.SHORT,
      hitDiceUsed: [{ className: ClassName.BARD, count: 2 }],
      hitPointsRecovered: 8,
      maxHitPoints: 20,
    };

    await expect(service.takeRest(character.id, request)).rejects.toThrow(
      BadRequestException,
    );
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('rejects starting a long rest at 0 HP', async () => {
    characterSheet.hitPoints.currentHP = 0;
    const request: TakeRestRequest = {
      restType: RestType.LONG,
      hitDiceUsed: [],
      hitPointsRecovered: 0,
      maxHitPoints: 20,
    };

    await expect(service.takeRest(character.id, request)).rejects.toThrow(
      BadRequestException,
    );
    expect(repository.save).not.toHaveBeenCalled();
  });
});
