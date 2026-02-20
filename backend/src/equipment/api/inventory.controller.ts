import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { User } from 'src/auth/api/decorators/auth-user.decorator';
import { AuthUser } from 'src/auth/domain/auth-user';
import { InventoryService } from '../application/inventory.service';
import { AddItemRequest } from './requests/add-item-request';
import { UpdateCurrencyRequest } from './requests/update-currency-request';
import { UpdateInventoryRequest } from './requests/update-inventory-request';
import { UpdatePossessionsRequest } from './requests/update-possessions-request';
import { AddStartingEquipmentRequest } from './requests/add-starting-equipment-request';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get(':inventoryId')
  async findMyCharacters(
    @User() { uid }: AuthUser,
    @Param('inventoryId') inventoryId: string,
  ) {
    return this.inventoryService.findInventory(uid, inventoryId);
  }

  @Post(':inventoryId')
  async addItem(
    @User() { uid }: AuthUser,
    @Param('inventoryId') inventoryId: string,
    @Body() request: AddItemRequest,
  ) {
    return this.inventoryService.addItem(uid, inventoryId, request);
  }

  @Patch(':inventoryId/addStartingEquipment')
  async addStartingEquipment(
    @User() { uid }: AuthUser,
    @Param('inventoryId') inventoryId: string,
    @Body() request: AddStartingEquipmentRequest,
  ) {
    return this.inventoryService.addStartingEquipment(uid, inventoryId, request);
  }

  @Patch(':inventoryId/updateItem')
  async updateInventoryItems(
    @User() { uid }: AuthUser,
    @Param('inventoryId') inventoryId: string,
    @Body() request: UpdateInventoryRequest,
  ) {
    return this.inventoryService.updateInventoryItem(uid, inventoryId, request);
  }

  @Patch(':inventoryId/updateCurrencies')
  async updateInventoryCurrencies(
    @User() { uid }: AuthUser,
    @Param('inventoryId') inventoryId: string,
    @Body() request: UpdateCurrencyRequest,
  ) {
    return this.inventoryService.updateInventoryCurrencies(
      uid,
      inventoryId,
      request,
    );
  }

  @Patch(':inventoryId/updatePossessions')
  async updateInventoryPossessions(
    @User() { uid }: AuthUser,
    @Param('inventoryId') inventoryId: string,
    @Body() request: UpdatePossessionsRequest,
  ) {
    return this.inventoryService.updateInventoryPossessions(
      uid,
      inventoryId,
      request,
    );
  }

  @Patch(':inventoryId/:itemId')
  async removeItem(
    @User() { uid }: AuthUser,
    @Param('inventoryId') inventoryId: string,
    @Param('itemId') itemId: string,
  ) {
    return this.inventoryService.deleteItem(uid, inventoryId, itemId);
  }
}
