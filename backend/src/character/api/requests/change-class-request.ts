import { IsEnum, IsOptional } from 'class-validator';
import { ClassName } from '~dtos/enums/class-name';
import { ChangeClassRequest as Request } from '~dtos/requests/character/change-class-request';

export class ChangeClassRequest implements Request {
  @IsEnum(ClassName)
  className: ClassName;
  @IsOptional()
  edition: number;
}
