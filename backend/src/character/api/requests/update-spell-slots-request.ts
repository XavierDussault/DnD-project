import { IsEnum, IsNumber } from 'class-validator';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { UpdateSpellSlotsRequest as Request } from '~dtos/requests/character/update-spell-slots-request';

export class UpdateSpellSlotsRequest implements Request {
  @IsEnum(SpellSlotPoolType)
  poolType: SpellSlotPoolType;
  @IsNumber()
  spellLevel: number;
  @IsNumber()
  usedSlots: number;
}
