import { useOutletContext } from "react-router-dom";
import { AuthUserContext } from "../../components/Auth/AuthGuard";

function useAuthUser() {
  return useOutletContext<AuthUserContext>();
}

export default useAuthUser;
