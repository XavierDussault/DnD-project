import { IsOptional, IsString } from 'class-validator';
import { UpdateCharacteristicsRequest as Request } from '~dtos/requests/character/update-characteristics-request';

export class UpdateCharacteristicsRequest implements Request {
  @IsString()
  @IsOptional()
  personality?: string;
  @IsString()
  @IsOptional()
  ideals?: string;
  @IsString()
  @IsOptional()
  bonds?: string;
  @IsString()
  @IsOptional()
  flaws?: string;
  @IsString()
  @IsOptional()
  faith?: string;
  @IsString()
  @IsOptional()
  hair?: string;
  @IsString()
  @IsOptional()
  skin?: string;
  @IsString()
  @IsOptional()
  eyes?: string;
  @IsString()
  @IsOptional()
  height?: string;
  @IsString()
  @IsOptional()
  weight?: string;
  @IsString()
  @IsOptional()
  age?: string;
  @IsString()
  @IsOptional()
  gender?: string;
}
