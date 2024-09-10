import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getOrgCustomer } from "@/pages/dashboard/Billing/services/customer-service";
import { CUSTOMER_CACHE_KEY } from "@/utils/constants";
import {
  getSubscribedAccounts,
  updateAccountbyMemberId,
} from "../../services/accounts-service";
import useDisplayError from "../useDisplayError";
import { Account } from "~dtos/dto/account-dto";
import { CreateAccountRequest } from "~dtos/requests/account/create-account-request";

function useSubscribedAccounts() {
  const accountsKey = ["subscribed-accounts"];
  const {
    data: accounts,
    isPending,
    error: fetchError,
  } = useQuery({
    queryKey: accountsKey,
    queryFn: getSubscribedAccounts,
  });

  const queryClient = useQueryClient();
  const { displayError } = useDisplayError();

  const customerKey = [CUSTOMER_CACHE_KEY];
  const {
    data: customer,
    isPending: isPendingCustomer,
    error: errorCustomer,
  } = useQuery({
    queryKey: customerKey,
    queryFn: getOrgCustomer,
  });

  const {
    mutate: update,
    error: updateError,
    isPending: updatePending,
  } = useMutation({
    mutationKey: accountsKey,
    mutationFn: (createAccountRequest: CreateAccountRequest) =>
      updateAccountbyMemberId(createAccountRequest),
    onSuccess: (updatedAccount: Account) => {
      const fetchedAccounts = queryClient.getQueryData<Account[]>(accountsKey);
      if (fetchedAccounts) {
        const updatedAccounts = fetchedAccounts.some(
          (account) => account.id === updatedAccount.id,
        )
          ? fetchedAccounts.map((account) =>
              account.id === updatedAccount.id ? updatedAccount : account,
            )
          : [...fetchedAccounts, updatedAccount];

        const updatedAccountsFiltered =
          updatedAccount.roles.length === 0
            ? updatedAccounts.filter(
                (account) => account.id !== updatedAccount.id,
              )
            : updatedAccounts;

        queryClient.setQueryData(accountsKey, updatedAccountsFiltered);

        queryClient.setQueryData(
          ["accounts", updatedAccount.memberId],
          updatedAccountsFiltered,
        );
      }
    },
    onSettled: (_data, error) => {
      queryClient
        .invalidateQueries({
          queryKey: customerKey,
          exact: true,
        })
        .then(() => {
          if (error) {
            displayError(error);
          }
        });
    },
  });

  return {
    accounts,
    update,
    customer,
    isPending: isPending || isPendingCustomer || updatePending,
    error: fetchError ?? errorCustomer ?? updateError,
  };
}

export default useSubscribedAccounts;
