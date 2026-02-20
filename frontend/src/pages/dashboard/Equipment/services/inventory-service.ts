import { apiGet, apiPatch, apiPost } from "@/services/api-client";
import { Inventory } from "~dtos/dto/inventory";
import { AddItemRequest } from "~dtos/requests/equipment/add-item-request";
import { AddStartingEquipmentRequest } from "~dtos/requests/equipment/add-starting-equipment-request";
import { UpdateCurrencyRequest } from "~dtos/requests/equipment/update-currency-request";
import { UpdateInventoryRequest } from "~dtos/requests/equipment/update-inventory-request";
import { UpdatePossessionsRequest } from "~dtos/requests/equipment/update-possessions-request";
const API_ENDPOINT = "/inventory";

export const getInventory = (inventoryId: string) =>
  apiGet<Inventory>(`${API_ENDPOINT}/${inventoryId}`);

export const addStartingEquipmentToInventory = (
  inventoryId: string,
  data: AddStartingEquipmentRequest,
) =>
  apiPatch<Inventory>(
    `${API_ENDPOINT}/${inventoryId}/addStartingEquipment`,
    data,
  );

export const addInventoryItem = (inventoryId: string, data: AddItemRequest) =>
  apiPost<Inventory>(`${API_ENDPOINT}/${inventoryId}`, data);

export const updateInventoryItem = (id: string, data: UpdateInventoryRequest) =>
  apiPatch<Inventory, UpdateInventoryRequest>(
    `${API_ENDPOINT}/${id}/updateItem`,
    data,
  );

export const updateInventoryCurrencies = (
  id: string,
  data: UpdateCurrencyRequest,
) =>
  apiPatch<Inventory, UpdateCurrencyRequest>(
    `${API_ENDPOINT}/${id}/updateCurrencies`,
    data,
  );

export const updateCharacterPossessions = (
  id: string,
  data: UpdatePossessionsRequest,
) =>
  apiPatch<Inventory, UpdatePossessionsRequest>(
    `${API_ENDPOINT}/${id}/updatePossessions`,
    data,
  );

export const removeInventoryItem = (id: string, itemId: string) =>
  apiPatch<Inventory, null>(`${API_ENDPOINT}/${id}/${itemId}`, null);
