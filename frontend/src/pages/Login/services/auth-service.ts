import { getCookie } from "typescript-cookie";
import { build } from "@/utils/url-builder";
import axiosInstance from "@/utils/AxiosSetup";
import { AuthUser } from "@/hooks/auth/useCurrentUser";

const API_ENDPOINT = "/auth";

export const signIn = async (jwt: string) => {
  const url = build(`${API_ENDPOINT}/signin`);
  await axiosInstance.post(url, { jwt });
};

export const getAuthUser = async () => {
  const url = build(`${API_ENDPOINT}/user`);
  const jwt = getCookie("jwt");

  const response = await axiosInstance.get<AuthUser>(url, {
    headers: {
      Authorization: `Bearer ${jwt}`,
    },
  });
  return response.data;
};
