import { Inventory } from '~dtos/dto/inventory';
import { MoneyType } from '~dtos/enums/money-type';

export const createInventoryFixture = (): Inventory => ({
  id: 'inventory-id',
  characterId: 'character-id',
  currency: {
    [MoneyType.COPPER]: 0,
    [MoneyType.SILVER]: 10,
    [MoneyType.ELECTRUM]: 0,
    [MoneyType.GOLD]: 5,
    [MoneyType.PLATINUM]: 0,
  },
  items: [],
  possessions: 'old notes',
});
