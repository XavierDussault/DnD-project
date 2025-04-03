import { IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { SpellRequest as Request } from '~dtos/requests/character/spell-request';

export class SpellRequest implements Request {
  @IsEnum(SpellName)
  name: SpellName;
  @IsOptional()
  edition: number;
  @IsBoolean()
  spellbook: boolean;
}
