import { IsEnum, IsNumber } from 'class-validator';
import { ClassName } from '~dtos/enums/class-name';
import { UpdateClassLevelRequest as Request } from '~dtos/requests/character/update-class-level-request';

export class UpdateClassLevelRequest implements Request {
  @IsEnum(ClassName)
  className: ClassName;
  @IsNumber()
  level: number;
}
