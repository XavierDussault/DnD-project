import { useMutation, useQueryClient } from "@tanstack/react-query";
import useDisplayError from "./useDisplayError";
import { AxiosError } from "axios";

export function useMutationFactory<TData>(queryKey: string[]) {
  const { displayError } = useDisplayError();
  const queryClient = useQueryClient();

  const onHandleSuccess = (updatedData: TData) => {
    queryClient.setQueryData<TData>(queryKey, updatedData);
  };

  const onHandleError = (apiError: AxiosError) => displayError(apiError);

  function useGenericMutation<TVars>(
    mutationFn: (data: TVars) => Promise<TData>,
  ) {
    return useMutation<TData, AxiosError, TVars>({
      mutationFn,
      mutationKey: queryKey,
      onSuccess: onHandleSuccess,
      onError: onHandleError,
    });
  }

  return { useGenericMutation };
}
