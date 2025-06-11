import { IsOptional, IsString } from 'class-validator';
import { UpdateNotesRequest as Request } from '~dtos/requests/character/update-notes-request';

export class UpdateNotesRequest implements Request {
  @IsString()
  @IsOptional()
  organizations?: string;
  @IsString()
  @IsOptional()
  allies?: string;
  @IsString()
  @IsOptional()
  enemies?: string;
  @IsString()
  @IsOptional()
  backstory?: string;
  @IsString()
  @IsOptional()
  other?: string;
}
