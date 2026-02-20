import { useMutationFactory } from "@/hooks/useMutationFactory";
import { INVENTORY_KEY } from "@/utils/query-keys";
import { Inventory } from "~dtos/dto/inventory";

export function useInventoryMutationFactory(inventoryId: string) {
  const queryKey = INVENTORY_KEY(inventoryId);
  return useMutationFactory<Inventory>(queryKey);
}
