import { EquipmentItemAssembler } from 'src/equipment/application/assemblers/equipment-item.assembler';
import { EquipmentItem } from '~dtos/dto/inventory';

describe('EquipmentItemAssembler', () => {
  let assembler: EquipmentItemAssembler;

  beforeEach(() => {
    assembler = new EquipmentItemAssembler();
  });

  it('should map fields to DTO', () => {
    const item: EquipmentItem = {
      id: 'item-1',
      name: 'Rope',
      quantity: 2,
      isEquipped: false,
      isAttuned: false,
    };

    const dto = assembler.toDto(item);

    expect(dto.id).toBe(item.id);
    expect(dto.name).toBe(item.name);
    expect(dto.quantity).toBe(item.quantity);
    expect(dto.isEquipped).toBe(item.isEquipped);
    expect(dto.chargeUsed).toBeUndefined();
    expect(dto.buff).toBeUndefined();
  });

  it('should include optional fields when present', () => {
    const item: EquipmentItem = {
      id: 'item-2',
      name: 'Wand',
      quantity: 1,
      isEquipped: true,
      isAttuned: false,
      chargeUsed: 1,
      buff: null,
    };

    const dto = assembler.toDto(item);

    expect(dto.chargeUsed).toBe(1);
    expect(dto.isEquipped).toBe(true);
  });
});
