import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { removeCookie } from "typescript-cookie";
import { MY_ACCOUNT_KEY } from "@/utils/query-keys";
import useDisplayError from "../useDisplayError";

function useSignOut() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { displayError } = useDisplayError();

  const { mutate } = useMutation({
    mutationFn: () => {
      removeCookie("jwt");
      navigate("/");
      queryClient
        .invalidateQueries({
          queryKey: MY_ACCOUNT_KEY,
          exact: true,
        })
        .then(() => {})
        .catch((error: Error) => displayError(error));
    },
  });

  return { signOut: mutate };
}

export default useSignOut;
