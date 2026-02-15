import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database.module';
import { InventoryController } from './api/inventory.controller';
import { EquipmentItemAssembler } from './application/assemblers/equipment-item.assembler';
import { InventoryAssembler } from './application/assemblers/inventory.assembler';
import { InventoryService } from './application/inventory.service';

@Module({
  controllers: [InventoryController],
  imports: [DatabaseModule.forRoot()],
  providers: [InventoryService, InventoryAssembler, EquipmentItemAssembler],
  exports: [InventoryService],
})
export class InventoryModule {}
