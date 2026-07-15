import { IsOptional, IsString } from 'class-validator';
import { AddProficiencyRequest as Request } from '~dtos/requests/characterSheet/add-proficiency-request';

export class AddProficiencyRequest implements Request {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
