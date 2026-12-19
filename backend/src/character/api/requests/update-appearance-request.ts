import { IsOptional, IsString } from 'class-validator';
import { UpdateAppearanceRequest as Request } from '~dtos/requests/character/update-appearance-request';

export class UpdateAppearanceRequest implements Request {
  @IsString()
  @IsOptional()
  appearance?: string;
}
