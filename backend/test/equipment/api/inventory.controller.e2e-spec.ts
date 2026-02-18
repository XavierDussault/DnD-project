import { HttpStatus, INestApplication } from '@nestjs/common';
import { AccountRepository } from 'src/account/domain/account-repository';
import { Character } from 'src/character/domain/character';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { EquipmentItemAssembler } from 'src/equipment/application/assemblers/equipment-item.assembler';
import { InventoryAssembler } from 'src/equipment/application/assemblers/inventory.assembler';
import { InventoryEquipRulesService } from 'src/equipment/application/inventory-equip-rules.service';
import { InventoryService } from 'src/equipment/application/inventory.service';
import { InventoryRepository } from 'src/equipment/domain/inventory-repository';
import { InventoryModule } from 'src/equipment/inventory.module';
import * as request from 'supertest';
import { createAccountFixture } from 'test/account/domain/account.fixture';
import { setupE2ETest } from 'test/setup-e2e';
import Equipment from '~dtos/constants/equipment/equipment';
import { createInventoryFixture } from '../domain/inventory.fixture';

jest.mock('~dtos/utils/equipmentBuilderUtils', () => {
  const actual = jest.requireActual('~dtos/utils/equipmentBuilderUtils');
  const resolveBuffValue = <T>(
    value: T | ((equipment?: Equipment) => T),
    equipment?: Equipment,
  ): T =>
    typeof value === 'function'
      ? (value as (e?: Equipment) => T)(equipment)
      : value;

  return {
    ...actual,
    rechargeChargesBasedOnDiceRoll: jest.fn(() => 1),
    resolveBuffValue,
  };
});

describe('InventoryController (e2e)', () => {
  let app: INestApplication;
  let inventoryRepository: jest.Mocked<InventoryRepository>;
  let accountRepository: jest.Mocked<AccountRepository>;
  let characterRepository: jest.Mocked<CharacterRepository>;
  let inventoryService: InventoryService;
  const account = createAccountFixture();

  beforeAll(async () => {
    const { app: application, get } = await setupE2ETest({
      module: InventoryModule,
      providers: [
        InventoryService,
        InventoryAssembler,
        EquipmentItemAssembler,
        InventoryEquipRulesService,
      ],
      useMockers: true,
    });

    app = application;
    inventoryRepository = get(InventoryRepository);
    accountRepository = get(AccountRepository);
    characterRepository = get(CharacterRepository);
    inventoryService = get(InventoryService);

    characterRepository.findByAccountId.mockResolvedValue([
      { id: 'character-id' } as Character,
    ]);
    inventoryService['characterRepository'].findByAccountId = jest
      .fn()
      .mockResolvedValue([{ id: 'character-id' } as Character]);
  });

  beforeEach(() => {
    characterRepository.findByAccountId.mockResolvedValue([
      { id: 'character-id' } as Character,
    ]);
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /inventory/:id', () => {
    it('should return inventory when user has access', async () => {
      const inventory = createInventoryFixture();
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(inventory);

      const res = await request(app.getHttpServer())
        .get(`/inventory/${inventory.id}`)
        .expect(HttpStatus.OK);

      expect(res.body.id).toBe(inventory.id);
      expect(res.body.currency).toEqual(inventory.currency);
    });

    it('should return 404 when inventory not found', async () => {
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(null);

      await request(app.getHttpServer())
        .get('/inventory/missing')
        .expect(HttpStatus.NOT_FOUND);
    });
  });

  describe('POST /inventory/:id', () => {
    it('should add item to inventory', async () => {
      const inventory = createInventoryFixture();
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(inventory);
      inventoryRepository.save.mockResolvedValue(inventory);

      const res = await request(app.getHttpServer())
        .post(`/inventory/${inventory.id}`)
        .send({
          inventoryId: inventory.id,
          name: 'Rope',
          quantity: 1,
          isContainer: false,
          hasUses: false,
        })
        .expect(HttpStatus.CREATED);

      expect(inventoryRepository.save).toHaveBeenCalled();
      expect(res.body.items).toBeDefined();
    });
  });

  describe('PATCH /inventory/:id/:itemId', () => {
    it('should remove item', async () => {
      const inventory = createInventoryFixture();
      inventory.items = [
        {
          id: 'i1',
          name: 'Bag',
          quantity: 1,
          isEquipped: false,
          content: [{ id: 'c1', name: 'Gem', quantity: 1, isEquipped: false }],
        },
      ];
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(inventory);
      inventoryRepository.save.mockResolvedValue(inventory);

      await request(app.getHttpServer())
        .patch(`/inventory/${inventory.id}/c1`)
        .expect(HttpStatus.OK);
    });
  });

  describe('PATCH /inventory/:id/updateItem', () => {
    it('should update item quantity', async () => {
      const inventory = createInventoryFixture();
      inventory.items = [
        { id: 'i1', name: 'Torch', quantity: 2, isEquipped: false },
      ];
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(inventory);
      inventoryRepository.save.mockResolvedValue(inventory);

      const res = await request(app.getHttpServer())
        .patch(`/inventory/${inventory.id}/updateItem`)
        .send({ inventoryId: inventory.id, itemId: 'i1', quantity: 3 })
        .expect(HttpStatus.OK);

      expect(res.body.items).toBeDefined();
    });
  });

  describe('PATCH /inventory/:id/updateCurrencies', () => {
    it('should update currencies', async () => {
      const inventory = createInventoryFixture();
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(inventory);
      inventoryRepository.save.mockResolvedValue(inventory);

      await request(app.getHttpServer())
        .patch(`/inventory/${inventory.id}/updateCurrencies`)
        .send({ GP: 1 })
        .expect(HttpStatus.OK);
    });
  });

  describe('PATCH /inventory/:id/updatePossessions', () => {
    it('should update possessions', async () => {
      const inventory = createInventoryFixture();
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(inventory);
      inventoryRepository.save.mockResolvedValue(inventory);

      const res = await request(app.getHttpServer())
        .patch(`/inventory/${inventory.id}/updatePossessions`)
        .send({ possessions: 'new notes' })
        .expect(HttpStatus.OK);

      expect(res.body.possessions).toBe('new notes');
    });
  });

  describe('Request validation', () => {
    it('should return 400 for invalid add item request', async () => {
      const inventory = createInventoryFixture();

      const res = await request(app.getHttpServer())
        .post(`/inventory/${inventory.id}`)
        .send({
          inventoryId: inventory.id,
          name: 'Rope',
          quantity: '1',
          isContainer: false,
          hasUses: false,
        })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain(
        'quantity must be a number conforming to the specified constraints',
      );
    });

    it('should return 400 for invalid update item request', async () => {
      const inventory = createInventoryFixture();

      const res = await request(app.getHttpServer())
        .patch(`/inventory/${inventory.id}/updateItem`)
        .send({ inventoryId: inventory.id, itemId: true, quantity: 3 })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain('itemId must be a string');
    });

    it('should return 400 for invalid update currencies request', async () => {
      const inventory = createInventoryFixture();

      const res = await request(app.getHttpServer())
        .patch(`/inventory/${inventory.id}/updateCurrencies`)
        .send({ GP: '1' })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain(
        'GP must be a number conforming to the specified constraints',
      );
    });

    it('should return 400 for invalid update possessions request', async () => {
      const inventory = createInventoryFixture();

      const res = await request(app.getHttpServer())
        .patch(`/inventory/${inventory.id}/updatePossessions`)
        .send({ possessions: true })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain('possessions must be a string');
    });
  });

  describe('Error handling', () => {
    it('should return 404 if account not found', async () => {
      const inventory = createInventoryFixture();
      accountRepository.findByUserId.mockResolvedValue(null);

      const res = await request(app.getHttpServer())
        .get(`/inventory/${inventory.id}`)
        .expect(HttpStatus.NOT_FOUND);

      expect(res.body.message).toEqual('Account not found');
    });

    it('should return 400 when adding item with quantity 0', async () => {
      const inventory = createInventoryFixture();
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(inventory);

      const res = await request(app.getHttpServer())
        .post(`/inventory/${inventory.id}`)
        .send({
          inventoryId: inventory.id,
          name: 'Rope',
          quantity: 0,
          isContainer: false,
          hasUses: false,
        })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toEqual(
        'Quantity must be provided to add item to inventory',
      );
    });

    it('should return 400 when item cannot be updated', async () => {
      const inventory = createInventoryFixture();
      accountRepository.findByUserId.mockResolvedValue(account);
      inventoryRepository.findById.mockResolvedValue(inventory);

      const res = await request(app.getHttpServer())
        .patch(`/inventory/${inventory.id}/updateItem`)
        .send({
          inventoryId: inventory.id,
          itemId: 'missing-item',
          quantity: 1,
        })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toEqual('Cannot update item');
    });
  });
});
