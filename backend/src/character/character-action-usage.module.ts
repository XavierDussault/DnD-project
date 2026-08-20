import { Module } from '@nestjs/common';
import { CharacterActionUsageService } from './application/character-action-usage.service';
@Module({
  providers: [CharacterActionUsageService],
  exports: [CharacterActionUsageService],
})
export class CharacterActionUsageModule {}
