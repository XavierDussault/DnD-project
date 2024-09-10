import { useMutation } from "@tanstack/react-query";
import { Location, useLocation, useNavigate } from "react-router-dom";
import { googleLogout } from "@react-oauth/google";
import { setCookie } from "typescript-cookie";
import { signIn } from "../services/auth-service";

// eslint-disable-next-line react-refresh/only-export-components
const HOMEPAGE = "/";

export interface AuthResult {
  additionalUserInfo: {
    isNewUser: boolean;
  };
}

function useAuthHandler() {
  const navigate = useNavigate();
  const location = useLocation();
  const { from } = (location.state as { from: Location }) ?? {
    from: { pathname: HOMEPAGE },
  };

  const {
    mutate,
    isPending: isSigningUp,
    error: signingError,
  } = useMutation({
    mutationFn: (jwt: string) => signIn(jwt),
    onSuccess: () => {
      navigate(from);
    },
    onError: googleLogout,
  });

  const handleAuthSuccess = (accessToken: string) => {
    mutate(accessToken);
  };

  return {
    handleAuthSuccess,
    signingError,
    isSigningUp,
  };
}

export default useAuthHandler;
