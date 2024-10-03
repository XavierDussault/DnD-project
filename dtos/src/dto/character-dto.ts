import { AdvancementType } from "~dtos/enums/advancement-type";
import { ClassName } from "~dtos/enums/class-name";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

export interface Character {
  id: string;
  name: string;
  level: number;
  classNames: ClassName[];
  species?: string;
  preferences: PreferenceOptions;
}

export interface PreferenceOptions {
  advancementType: AdvancementType;
  hitPointType: HitPointsManagement;
  encumbranceType: EncumbraceType;
  coinWeight: boolean;
}
