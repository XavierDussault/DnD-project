import { IsNumber, IsString } from 'class-validator';
import { UpdateChargeRequest as Request } from '~dtos/requests/character/update-charge-request';

export class UpdateChargeRequest implements Request {
  @IsString()
  trackingId: string;
  @IsNumber()
  usedCharges: number;
}
