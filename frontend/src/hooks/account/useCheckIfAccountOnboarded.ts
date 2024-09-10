import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import useMyAccount from "@/hooks/account/useMyAccount";

function useCheckIfAccountOnboarded() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    myAccount,
    error,
    isAccountPending: isPendingAccount,
  } = useMyAccount();

  useEffect(() => {
    if (
      !isPendingAccount &&
      !error &&
      myAccount &&
      !myAccount.onboarded &&
      location.pathname !== "/onboarding"
    ) {
      navigate("/onboarding", { state: { from: location }, replace: true });
    } else if (myAccount?.onboarded && location.pathname === "/onboarding") {
      navigate("/", { replace: true });
    }
  }, [myAccount, isPendingAccount, navigate, location]);

  return {
    myAccount,
    isPendingAccount,
  };
}

export default useCheckIfAccountOnboarded;
