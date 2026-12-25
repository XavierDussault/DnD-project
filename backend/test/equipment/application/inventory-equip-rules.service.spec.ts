import { CharacterRepository } from 'src/character/domain/character-repository';
import { InventoryEquipRulesService } from 'src/equipment/application/inventory-equip-rules.service';
import { ArmorType } from '~dtos/enums/armor-type';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { WeaponProperty } from '~dtos/enums/equipment/weapon-classification';
import { FeatName } from '~dtos/enums/feat-name';
import { getReferenceEquipment } from '~dtos/utils/equipmentUtils';
import { createInventoryFixture } from '../domain/inventory.fixture';

jest.mock('~dtos/utils/equipmentUtils', () => ({
  getReferenceEquipment: jest.fn(),
}));

const createCharacterRepositoryMock = () =>
  ({
    save: jest.fn(),
    findByAccountId: jest.fn(),
    findById: jest.fn().mockResolvedValue({
      additionalFeats: [],
      choices: {
        classSelection: [],
        background: [],
        species: [],
        abilityScores: [],
        equipment: [],
      },
    }),
    deleteById: jest.fn(),
  }) as unknown as jest.Mocked<CharacterRepository>;

describe('InventoryEquipRulesService - armor and shield rules', () => {
  let service: InventoryEquipRulesService;

  beforeEach(() => {
    service = new InventoryEquipRulesService(createCharacterRepositoryMock());
  });

  it('should keep only one non-shield armor equipped', async () => {
    const inventory = createInventoryFixture();
    inventory.items = [
      {
        id: 'armor-1',
        name: 'Leather Armor',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'armor-2',
        name: 'Chain Mail',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Leather Armor' || item.name === 'Chain Mail') {
        return {
          equipmentType: EquipmentType.ARMOR,
          armorCategory: { armorType: ArmorType.LIGHT },
        };
      }
      return { isContainer: false };
    });

    await service.normalizeEquippedItems(inventory, inventory.items[1]);

    expect(inventory.items.find((i) => i.id === 'armor-1')?.isEquipped).toBe(
      false,
    );
    expect(inventory.items.find((i) => i.id === 'armor-2')?.isEquipped).toBe(
      true,
    );
  });

  it('should keep only one shield equipped', async () => {
    const inventory = createInventoryFixture();
    inventory.items = [
      {
        id: 'shield-1',
        name: 'Shield A',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'shield-2',
        name: 'Shield B',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Shield A' || item.name === 'Shield B') {
        return {
          equipmentType: EquipmentType.ARMOR,
          armorCategory: { armorType: ArmorType.SHIELDS },
        };
      }
      return { isContainer: false };
    });

    await service.normalizeEquippedItems(inventory, inventory.items[1]);

    expect(inventory.items.find((i) => i.id === 'shield-1')?.isEquipped).toBe(
      false,
    );
    expect(inventory.items.find((i) => i.id === 'shield-2')?.isEquipped).toBe(
      true,
    );
  });

  it('should unequip shield when equipping a two-handed weapon', async () => {
    const inventory = createInventoryFixture();
    inventory.items = [
      {
        id: 'shield-1',
        name: 'Shield',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'weapon-1',
        name: 'Greatsword',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Shield') {
        return {
          equipmentType: EquipmentType.ARMOR,
          armorCategory: { armorType: ArmorType.SHIELDS },
        };
      }
      if (item.name === 'Greatsword') {
        return {
          equipmentType: EquipmentType.WEAPON,
          properties: [WeaponProperty.TWO_HANDED],
        };
      }
      return { isContainer: false };
    });

    await service.normalizeEquippedItems(inventory, inventory.items[1]);

    expect(inventory.items.find((i) => i.id === 'shield-1')?.isEquipped).toBe(
      false,
    );
    expect(inventory.items.find((i) => i.id === 'weapon-1')?.isEquipped).toBe(
      true,
    );
  });
});

describe('InventoryEquipRulesService - weapon rules', () => {
  let service: InventoryEquipRulesService;
  let characterRepository: jest.Mocked<CharacterRepository>;

  beforeEach(() => {
    characterRepository = createCharacterRepositoryMock();
    service = new InventoryEquipRulesService(characterRepository);
  });

  it('should allow dual-wield only with light weapons and no shield', async () => {
    const inventory = createInventoryFixture();
    inventory.items = [
      {
        id: 'weapon-1',
        name: 'Dagger',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'weapon-2',
        name: 'Longsword',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Dagger') {
        return {
          equipmentType: EquipmentType.WEAPON,
          properties: [WeaponProperty.LIGHT],
        };
      }
      if (item.name === 'Longsword') {
        return {
          equipmentType: EquipmentType.WEAPON,
          properties: [],
        };
      }
      return { isContainer: false };
    });

    await service.normalizeEquippedItems(inventory, inventory.items[1]);

    expect(inventory.items.find((i) => i.id === 'weapon-1')?.isEquipped).toBe(
      false,
    );
    expect(inventory.items.find((i) => i.id === 'weapon-2')?.isEquipped).toBe(
      true,
    );
  });

  it('should keep two light weapons equipped when equipping second light weapon', async () => {
    const inventory = createInventoryFixture();
    inventory.items = [
      {
        id: 'weapon-1',
        name: 'Dagger A',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'weapon-2',
        name: 'Dagger B',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Dagger A' || item.name === 'Dagger B') {
        return {
          equipmentType: EquipmentType.WEAPON,
          properties: [WeaponProperty.LIGHT],
        };
      }
      return { isContainer: false };
    });

    await service.normalizeEquippedItems(inventory, inventory.items[1]);

    expect(inventory.items.find((i) => i.id === 'weapon-1')?.isEquipped).toBe(
      true,
    );
    expect(inventory.items.find((i) => i.id === 'weapon-2')?.isEquipped).toBe(
      true,
    );
  });

  it('should keep two non-light one-handed weapons equipped with dual wielder feat', async () => {
    const inventory = createInventoryFixture();
    inventory.items = [
      {
        id: 'weapon-1',
        name: 'Longsword A',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'weapon-2',
        name: 'Longsword B',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    characterRepository.findById.mockResolvedValue({
      additionalFeats: [],
      choices: {
        classSelection: [
          { id: 'feat-choice', value: FeatName.DUAL_WIELDER, level: 4 },
        ],
        background: [],
        species: [],
        abilityScores: [],
        equipment: [],
      },
    } as never);

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Longsword A' || item.name === 'Longsword B') {
        return {
          equipmentType: EquipmentType.WEAPON,
          properties: [],
        };
      }
      return { isContainer: false };
    });

    await service.normalizeEquippedItems(inventory, inventory.items[1]);

    expect(inventory.items.find((i) => i.id === 'weapon-1')?.isEquipped).toBe(
      true,
    );
    expect(inventory.items.find((i) => i.id === 'weapon-2')?.isEquipped).toBe(
      true,
    );
  });

  it('should keep one light and one non-light one-handed weapon equipped with dual wielder feat', async () => {
    const inventory = createInventoryFixture();
    inventory.items = [
      {
        id: 'weapon-1',
        name: 'Dagger',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'weapon-2',
        name: 'Longsword',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    characterRepository.findById.mockResolvedValue({
      additionalFeats: [],
      choices: {
        classSelection: [
          { id: 'feat-choice', value: FeatName.DUAL_WIELDER, level: 4 },
        ],
        background: [],
        species: [],
        abilityScores: [],
        equipment: [],
      },
    } as never);

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Dagger') {
        return {
          equipmentType: EquipmentType.WEAPON,
          properties: [WeaponProperty.LIGHT],
        };
      }
      if (item.name === 'Longsword') {
        return {
          equipmentType: EquipmentType.WEAPON,
          properties: [],
        };
      }
      return { isContainer: false };
    });

    await service.normalizeEquippedItems(inventory, inventory.items[1]);

    expect(inventory.items.find((i) => i.id === 'weapon-1')?.isEquipped).toBe(
      true,
    );
    expect(inventory.items.find((i) => i.id === 'weapon-2')?.isEquipped).toBe(
      true,
    );
  });

  it('should keep shield equipped and only one light weapon when equipping another light weapon', async () => {
    const inventory = createInventoryFixture();
    inventory.items = [
      {
        id: 'shield-1',
        name: 'Shield',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'weapon-1',
        name: 'Dagger A',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'weapon-2',
        name: 'Dagger B',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Shield') {
        return {
          equipmentType: EquipmentType.ARMOR,
          armorCategory: { armorType: ArmorType.SHIELDS },
        };
      }
      if (item.name === 'Dagger A' || item.name === 'Dagger B') {
        return {
          equipmentType: EquipmentType.WEAPON,
          properties: [WeaponProperty.LIGHT],
        };
      }
      return { isContainer: false };
    });

    await service.normalizeEquippedItems(inventory, inventory.items[2]);

    expect(inventory.items.find((i) => i.id === 'shield-1')?.isEquipped).toBe(
      true,
    );
    expect(inventory.items.find((i) => i.id === 'weapon-1')?.isEquipped).toBe(
      false,
    );
    expect(inventory.items.find((i) => i.id === 'weapon-2')?.isEquipped).toBe(
      true,
    );
  });

  it('should prioritize the selected armor when it is after another equipped armor', async () => {
    const inventory = createInventoryFixture();

    inventory.items = [
      {
        id: 'armor-1',
        name: 'Leather Armor',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
      {
        id: 'armor-2',
        name: 'Chain Mail',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
      },
    ];

    (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
      if (item.name === 'Leather Armor' || item.name === 'Chain Mail') {
        return {
          equipmentType: EquipmentType.ARMOR,
          armorCategory: { armorType: ArmorType.LIGHT },
        };
      }

      return { isContainer: false };
    });

    await service.normalizeEquippedItems(
      inventory,
      inventory.items[1], // Chain Mail = prioritizedItem
    );

    expect(inventory.items.find((i) => i.id === 'armor-1')?.isEquipped).toBe(
      false,
    );
    expect(inventory.items.find((i) => i.id === 'armor-2')?.isEquipped).toBe(
      true,
    );
  });
});
