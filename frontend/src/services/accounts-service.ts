import { Account } from "~dtos/dto/account-dto";
import { UpdateAccountRequest } from "~dtos/requests/update-account-request";
import { apiGet, apiPut } from "./api-client";

const API_ENDPOINT = "/accounts";

export const getMyAccount = () => apiGet<Account>(`${API_ENDPOINT}/me`);

export const updateMyAccount = (
  accountId: string,
  data: UpdateAccountRequest,
) => apiPut<Account>(`${API_ENDPOINT}/${accountId}`, data);
