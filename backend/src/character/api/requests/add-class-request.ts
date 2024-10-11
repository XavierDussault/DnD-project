import { IsEnum } from 'class-validator';
import { ClassName } from '~dtos/enums/class-name';
import { AddClassRequest as Request } from '~dtos/requests/character/add-class-request';

export class AddClassRequest implements Request {
  @IsEnum(ClassName)
  className: ClassName;
}
