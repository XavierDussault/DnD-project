import { useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";
import { AuthError } from "firebase/auth";
import { auth } from "./firebase";

function useRedirectLoggedInUser(
  isSigningUp: boolean,
  signingError?: Error | AuthError,
  redirectPath = "/",
) {
  const [user, isLoading] = useAuthState(auth as any);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSigningUp && !isLoading && !signingError && user) {
      navigate(redirectPath, { replace: true });
    }
  }, [isLoading, isSigningUp, navigate, redirectPath, user]);

  return { isAuthStateLoading: isLoading };
}

export default useRedirectLoggedInUser;
