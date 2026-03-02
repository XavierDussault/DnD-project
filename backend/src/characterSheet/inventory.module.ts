import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database.module';
import { CharacterSheetController } from './api/characterSheet.controller';
import { CharacterSheetService } from './application/characterSheet.service';
import { CharacterSheetAssembler } from './application/assemblers/characterSheet.assembler';
import { EquipmentItemAssembler } from 'src/equipment/application/assemblers/equipment-item.assembler';

@Module({
  controllers: [CharacterSheetController],
  imports: [DatabaseModule.forRoot()],
  providers: [
    CharacterSheetService,
    CharacterSheetAssembler,
    EquipmentItemAssembler,
  ],
  exports: [CharacterSheetService],
})
export class CharacterSheetModule {}
