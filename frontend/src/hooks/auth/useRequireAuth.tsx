import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCurrentUser } from "./useCurrentUser";

export function useRequireAuth(redirectPath = "/login") {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate(redirectPath, { state: { from: location }, replace: true });
    }
  }, [user, navigate, redirectPath, location]);

  return {
    user,
  };
}
