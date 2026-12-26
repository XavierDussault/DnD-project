import { EquipmentItemAssembler } from 'src/equipment/application/assemblers/equipment-item.assembler';
import { InventoryAssembler } from 'src/equipment/application/assemblers/inventory.assembler';
import { MoneyType } from '~dtos/enums/money-type';

describe('InventoryAssembler', () => {
  let assembler: InventoryAssembler;

  beforeEach(() => {
    assembler = new InventoryAssembler(new EquipmentItemAssembler());
  });

  it('should map top-level items to DTO', () => {
    const inventory = {
      id: 'inv-1',
      characterId: 'char-1',
      currency: {
        [MoneyType.COPPER]: 0,
        [MoneyType.SILVER]: 1,
        [MoneyType.ELECTRUM]: 0,
        [MoneyType.GOLD]: 0,
        [MoneyType.PLATINUM]: 0,
      },
      items: [
        {
          id: 'i1',
          name: 'Sword',
          quantity: 1,
          isEquipped: false,
          isAttuned: false,
          isContainer: false,
        },
      ],
      possessions: 'notes',
    };

    const dto = assembler.toDto(inventory);

    expect(dto.id).toBe('inv-1');
    expect(dto.currency).toEqual(inventory.currency);
    expect(dto.items).toHaveLength(1);
    expect(dto.items[0]).toMatchObject({ id: 'i1', name: 'Sword' });
  });

  it('should map nested content under parent item', () => {
    const inventory = {
      id: 'inv-2',
      characterId: 'char-2',
      currency: {
        [MoneyType.COPPER]: 0,
        [MoneyType.SILVER]: 0,
        [MoneyType.ELECTRUM]: 0,
        [MoneyType.GOLD]: 0,
        [MoneyType.PLATINUM]: 0,
      },
      items: [
        {
          id: 'parent',
          name: 'Bag',
          quantity: 1,
          isEquipped: false,
          isAttuned: false,
          isContainer: true,
          content: [
            {
              id: 'child',
              name: 'Gem',
              quantity: 1,
              isEquipped: false,
              isAttuned: false,
              isContainer: false,
            },
          ],
        },
      ],
    };

    const dto = assembler.toDto(inventory);

    expect(dto.items).toHaveLength(1);
    expect(dto.items[0].id).toBe('parent');
    expect(dto.items[0].content).toHaveLength(1);
    expect(dto.items[0].content[0].id).toBe('child');
  });
});
