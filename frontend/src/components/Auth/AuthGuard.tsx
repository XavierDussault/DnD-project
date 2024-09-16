import { Outlet } from "react-router-dom";
import { useRequireAuth } from "@/hooks/auth/useRequireAuth";
import { AuthUser } from "@/hooks/auth/useCurrentUser";

export interface AuthUserContext {
  user: AuthUser;
}

function AuthGuard() {
  const { user } = useRequireAuth();

  if (!user) {
    return null;
  }

  const authUserContext: AuthUserContext = { user };

  return <Outlet context={authUserContext} />;
}

export default AuthGuard;
