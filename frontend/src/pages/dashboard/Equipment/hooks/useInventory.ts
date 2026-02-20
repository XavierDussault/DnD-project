import { useErrorBoundary } from "@/hooks/useErrorBoundary";
import { INVENTORY_KEY } from "@/utils/query-keys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { AddItemRequest } from "~dtos/requests/equipment/add-item-request";
import { AddStartingEquipmentRequest } from "~dtos/requests/equipment/add-starting-equipment-request";
import { UpdateCurrencyRequest } from "~dtos/requests/equipment/update-currency-request";
import { UpdateInventoryRequest } from "~dtos/requests/equipment/update-inventory-request";
import { UpdatePossessionsRequest } from "~dtos/requests/equipment/update-possessions-request";
import {
  addInventoryItem,
  addStartingEquipmentToInventory,
  getInventory,
  removeInventoryItem,
  updateCharacterPossessions,
  updateInventoryCurrencies,
  updateInventoryItem,
} from "../services/inventory-service";
import { useInventoryMutationFactory } from "./useInventoryMutationFactory";

function useInventory(inventoryId = "") {
  const { useGenericMutation } = useInventoryMutationFactory(inventoryId);

  const QUERY_KEY = INVENTORY_KEY(inventoryId);
  const queryClient = useQueryClient();
  const { showBoundary } = useErrorBoundary();

  const {
    data: inventory,
    isPending: fetchInventoryPending,
    error: fetchInventoryError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => getInventory(inventoryId),
    staleTime: 1000 * 60 * 10,
    retry(failureCount, newError: AxiosError) {
      return newError.response?.status !== 403 && failureCount < 2;
    },
    placeholderData: () => queryClient.getQueryData(QUERY_KEY),
  });

  if (fetchInventoryError && fetchInventoryError.response?.status !== 403) {
    showBoundary(fetchInventoryError);
  }

  const addItem = useGenericMutation((data: AddItemRequest) =>
    addInventoryItem(inventoryId, data),
  );

  const addStartingEquipment = useGenericMutation(
    (data: AddStartingEquipmentRequest) =>
      addStartingEquipmentToInventory(inventoryId, data),
  );

  const updateItem = useGenericMutation((data: UpdateInventoryRequest) => {
    return updateInventoryItem(inventoryId, data);
  });

  const updateCurrencies = useGenericMutation((data: UpdateCurrencyRequest) =>
    updateInventoryCurrencies(inventoryId, data),
  );

  const updatePossessions = useGenericMutation(
    (data: UpdatePossessionsRequest) =>
      updateCharacterPossessions(inventoryId, data),
  );

  const removeItem = useGenericMutation((itemId: string) =>
    removeInventoryItem(inventoryId, itemId),
  );

  const isPending = [
    fetchInventoryPending,
    addItem.isPending,
    addStartingEquipment.isPending,
    updateItem.isPending,
    updateCurrencies.isPending,
    updatePossessions.isPending,
    removeItem.isPending,
  ].some(Boolean);

  const error = [
    fetchInventoryError,
    addItem.error,
    addStartingEquipment.error,
    updateItem.error,
    updateCurrencies.error,
    updatePossessions.error,
    removeItem.error,
  ].find((err) => err !== null && err !== undefined);

  return {
    addItem: addItem.mutate,
    addStartingEquipment: addStartingEquipment.mutate,
    updateItem: updateItem.mutate,
    updateCurrencies: updateCurrencies.mutate,
    updatePossessions: updatePossessions.mutate,
    removeItem: removeItem.mutate,
    inventory,
    isPending,
    error,
  };
}

export default useInventory;
