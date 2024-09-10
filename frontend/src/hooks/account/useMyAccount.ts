import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { getMyAccount, updateMyAccount } from "@/services/accounts-service";
import { useErrorBoundary } from "../useErrorBoundary";
import { Account } from "~dtos/dto/account-dto";
import { MY_ACCOUNT_KEY } from "@/utils/query-keys";

function useMyAccount() {
  const QUERY_KEY = MY_ACCOUNT_KEY;
  const { showBoundary } = useErrorBoundary();

  const {
    data,
    isPending: getMyAccountPending,
    error: getMyAccountError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: getMyAccount,
    retry(failureCount, error: AxiosError) {
      return error.response?.status !== 403 && failureCount < 2;
    },
  });

  if (getMyAccountError && getMyAccountError.response?.status === 403) {
    showBoundary(getMyAccountError);
  }

  const queryClient = useQueryClient();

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
    onSuccess: (updatedAccount: Account) =>
      queryClient.setQueryData(QUERY_KEY, updatedAccount),
  });

  return {
    myAccount: data,
    update,
    isAccountPending: getMyAccountPending ?? updatePending,
    error: getMyAccountError ?? updateError,
  };
}

export default useMyAccount;
