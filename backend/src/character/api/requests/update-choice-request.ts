import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { ClassName } from '~dtos/enums/class-name';
import { UpdateChoiceRequest as Request } from '~dtos/requests/character/update-choice-request';

export class UpdateChoiceRequest implements Request {
  @IsString()
  id: string;
  @IsString()
  section: string;
  @IsString()
  type: string;
  @IsString()
  value: string;
  @IsInt()
  @IsOptional()
  level?: number;
  @IsOptional()
  @IsEnum(ClassName)
  className?: ClassName;
}
