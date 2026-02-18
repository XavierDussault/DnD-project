import { useMutation, useQueryClient } from "@tanstack/react-query";
import useDisplayError from "./useDisplayError";
import { AxiosError } from "axios";

export function useMutationFactory<TData>(queryKey: string[]) {
  const { displayError } = useDisplayError();
  const queryClient = useQueryClient();

  interface MutationCallbacks {
    onSuccess?: (updatedData: TData) => void;
    onError?: (apiError: AxiosError) => void;
  }

  const onHandleSuccess = (updatedData: TData) => {
    queryClient.setQueryData<TData>(queryKey, updatedData);
  };

  const onHandleError = (apiError: AxiosError) => displayError(apiError);

  function useGenericMutation<TVars>(
    mutationFn: (data: TVars) => Promise<TData>,
    callbacks?: MutationCallbacks,
  ) {
    return useMutation<TData, AxiosError, TVars>({
      mutationFn,
      mutationKey: queryKey,
      onSuccess: (updatedData) => {
        onHandleSuccess(updatedData);
        callbacks?.onSuccess?.(updatedData);
      },
      onError: (apiError) => {
        onHandleError(apiError);
        callbacks?.onError?.(apiError);
      },
    });
  }

  return { useGenericMutation };
}
