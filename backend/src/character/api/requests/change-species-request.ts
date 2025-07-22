import { IsEnum, IsNumber, IsOptional } from 'class-validator';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { ChangeSpeciesRequest as Request } from '~dtos/requests/character/change-species-request';

export class ChangeSpeciesRequest implements Request {
  @IsEnum(SpeciesName)
  speciesName: SpeciesName;
  @IsOptional()
  @IsNumber()
  edition: number;
}
