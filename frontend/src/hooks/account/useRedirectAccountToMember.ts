import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useErrorBoundary } from "../useErrorBoundary";
import useAccount from "./useAccount";

function useRedirectAccountToMember(memberId = "") {
  const navigate = useNavigate();
  const location = useLocation();
  const { showBoundary } = useErrorBoundary();
  const { account, error, isAccountPending } = useAccount(memberId);

  useEffect(() => {
    if (
      (error !== null && error?.status === 404) ||
      (!isAccountPending && !account?.roles.length)
    ) {
      showBoundary("AccountWithoutRoleException", () => {
        navigate(`/members?id=${memberId}`, {
          state: { from: location },
          replace: true,
        });
      });
    }
  }, [account?.roles.length, memberId, error, isAccountPending]);
}

export default useRedirectAccountToMember;
