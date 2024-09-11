import { getCookie } from "typescript-cookie";
import { Account } from "~dtos/dto/account-dto";
import axiosInstance from "../utils/AxiosSetup";
import { build } from "../utils/url-builder";
import { UpdateAccountRequest } from "~dtos/requests/update-account-request";

const API_ENDPOINT = "/accounts";

const jwt = getCookie("jwt");

export const getMyAccount: () => Promise<Account> = async () => {
  const url = build(`${API_ENDPOINT}/me`);
  const response = await axiosInstance.get<Account>(url, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
};

export const updateMyAccount = async (
  accountId: string,
  updateRequest: UpdateAccountRequest
) => {
  const url = build(`${API_ENDPOINT}/${accountId}`);
  const response = await axiosInstance.put<Account>(url, updateRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
};
