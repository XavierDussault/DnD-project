import { getCookie } from "typescript-cookie";
import axiosInstance from "@/utils/AxiosSetup";
import { build } from "@/utils/url-builder";

function getAuthHeaders() {
  const jwt = getCookie("jwt");
  return jwt ? { Authorization: `Bearer ${jwt}` } : {};
}

export async function apiGet<T>(url: string): Promise<T> {
  const response = await axiosInstance.get<T>(build(url), {
    headers: getAuthHeaders(),
  });
  return response.data;
}

export async function apiPost<T, U = unknown>(
  url: string,
  data?: U,
): Promise<T> {
  const response = await axiosInstance.post<T>(build(url), data ?? {}, {
    headers: getAuthHeaders(),
  });
  return response.data;
}

export async function apiPut<T, U = unknown>(url: string, data: U): Promise<T> {
  const response = await axiosInstance.put<T>(build(url), data, {
    headers: getAuthHeaders(),
  });
  return response.data;
}

export async function apiPatch<T, U = unknown>(
  url: string,
  data: U,
): Promise<T> {
  const response = await axiosInstance.patch<T>(build(url), data, {
    headers: getAuthHeaders(),
  });
  return response.data;
}

export async function apiDelete<T = void>(url: string): Promise<T> {
  const response = await axiosInstance.delete<T>(build(url), {
    headers: getAuthHeaders(),
  });
  return response.data;
}
