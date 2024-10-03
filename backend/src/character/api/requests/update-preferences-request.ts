import { IsBoolean, IsEnum } from 'class-validator';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { UpdatePreferencesRequest as Request } from '~dtos/requests/character/update-preferences-request';

export class UpdatePreferencesRequest implements Request {
  @IsEnum(AdvancementType)
  advancementType: AdvancementType;
  @IsEnum(HitPointsManagement)
  hitPointType: HitPointsManagement;
  @IsEnum(EncumbraceType)
  encumbranceType: EncumbraceType;
  @IsBoolean()
  coinWeight: boolean;
}
