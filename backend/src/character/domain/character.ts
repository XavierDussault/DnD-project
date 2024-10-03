import { AdvancementType } from '~dtos/enums/advancement-type';
import { ClassName } from '~dtos/enums/class-name';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';

export interface Character {
  id: string;
  name?: string;
  accountId: string;
  xp: number;
  classNames: ClassName[];
  species?: string; //enum
  preferences: PreferencesOptions;
}

export interface PreferencesOptions {
  advancementType: AdvancementType;
  hitPointType: HitPointsManagement;
  encumbranceType: EncumbraceType;
  coinWeight: boolean;
}
