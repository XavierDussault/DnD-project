import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { getAccountByMemberId } from "@/services/accounts-service";

function useAccount(memberId = "") {
  const QUERY_KEY = ["accounts", memberId];

  const {
    data: account,
    error: fetchError,
    isPending: fetchPending,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => getAccountByMemberId(memberId),
    retry(failureCount, error: AxiosError) {
      return error.response?.status !== 404 && failureCount < 2;
    },
  });

  return {
    account,
    error: fetchError,
    isAccountPending: fetchPending,
  };
}

export default useAccount;
