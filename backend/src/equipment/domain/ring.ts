import { DamageType } from '~dtos/enums/damage-type';
import Equipment from './equipment';

export default interface Ring extends Equipment {
  damageResistance: DamageType[];
  // TODO check for more properties
}
