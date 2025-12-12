import Equipment from '../../../equipment';
import { UNCOMMON_ITEMS } from './uncommon-item-2014';
import { RARE_ITEMS } from './rare-item-2014';
import { VERY_RARE_ITEMS } from './very-rare-item';
import { LEGENDARY_ITEMS } from './legendary-item-2014';

export const ITEMS: Equipment[] = [
  UNCOMMON_ITEMS,
  RARE_ITEMS,
  VERY_RARE_ITEMS,
  LEGENDARY_ITEMS,
].flat();
