import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { removeCookie } from "typescript-cookie";
import { MY_ACCOUNT_KEY } from "@/utils/query-keys";

function useSignOut() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  function signOut() {
    removeCookie("jwt");
    queryClient.removeQueries({ queryKey: MY_ACCOUNT_KEY });
    queryClient.cancelQueries({ queryKey: MY_ACCOUNT_KEY });
    navigate("/");
  }

  return { signOut };
}

export default useSignOut;
