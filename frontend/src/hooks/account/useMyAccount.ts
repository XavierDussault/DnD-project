import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { getMyAccount, updateMyAccount } from "@/services/accounts-service";
import { useErrorBoundary } from "../useErrorBoundary";
import { Account } from "~dtos/dto/account-dto";
import { MY_ACCOUNT_KEY } from "@/utils/query-keys";

function useMyAccount() {
  const QUERY_KEY = MY_ACCOUNT_KEY;
  const { showBoundary } = useErrorBoundary();
  const queryClient = useQueryClient();

  const {
    data,
    isPending: getMyAccountPending,
    error: getMyAccountError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: getMyAccount,
    staleTime: 1000 * 60 * 10,
    retry(failureCount, error: AxiosError) {
      return error.response?.status !== 403 && failureCount < 2;
    },
    placeholderData: () => queryClient.getQueryData(QUERY_KEY),
  });

  if (getMyAccountError && getMyAccountError.response?.status === 403) {
    showBoundary(getMyAccountError);
  }

  const {
    mutate: update,
    error: updateError,
    isPending: updatePending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (account: Account) =>
      updateMyAccount(account.id, {
        onboarded: account.onboarded,
        userName: account.userName,
      }),
    onSuccess: (updatedAccount: Account) => {
      queryClient.setQueryData(QUERY_KEY, updatedAccount);
    },
  });

  return {
    update,
    myAccount: data,
    isAccountPending: getMyAccountPending || updatePending,
    error: getMyAccountError ?? updateError,
  };
}

export default useMyAccount;
