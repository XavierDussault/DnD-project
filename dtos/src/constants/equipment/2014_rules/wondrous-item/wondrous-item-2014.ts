import Equipment from '~dtos/constants/equipment/equipment';
import { LEGENDARY_ITEMS } from './legendary-item-2014';
import { RARE_ITEMS } from './rare-item-2014';
import { UNCOMMON_ITEMS } from './uncommon-item-2014';
import { VERY_RARE_ITEMS } from './very-rare-item';

export const ITEMS_2014: Equipment[] = [
  UNCOMMON_ITEMS,
  RARE_ITEMS,
  VERY_RARE_ITEMS,
  LEGENDARY_ITEMS,
].flat();
