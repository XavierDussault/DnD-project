import { EquipmentItem } from '~dtos/dto/inventory';
import { BuffName } from '~dtos/enums/buff-name';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';

export class EquipmentItemDto implements EquipmentItem {
  constructor(
    public id: string,
    public name: EquipmentName | string,
    public quantity: number,
    public isEquipped: boolean,
    public isAttuned: boolean,
    public isContainer: boolean,
    public chargeUsed?: number,
    public buff?: BuffName,
  ) {}
}
