import { getCookie } from "typescript-cookie";
import axiosInstance from "@/utils/AxiosSetup";
import { build } from "@/utils/url-builder";
import { Character } from "~dtos/dto/character-dto";
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";
import { AddClassRequest } from "~dtos/requests/character/add-class-request";
import { UpdateXpRequest } from "~dtos/requests/character/update-xp-request";
import { UpdateHpRequest } from "~dtos/requests/character/update-hp-request";

const API_ENDPOINT = "/characters";

export async function getCharacters() {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}`);
  const response = await axiosInstance.get<Character[]>(url, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function getCharacter(characterId: string) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}`);
  const response = await axiosInstance.get<Character>(url, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function createCharacter() {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}`);
  const response = await axiosInstance.post<Character>(
    url,
    {},
    {
      headers: { Authorization: `Bearer ${jwt}` },
    },
  );
  return response.data;
}

export async function updateCharacterName(
  characterId: string,
  updateNameRequest: UpdateNameRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/name`);
  const response = await axiosInstance.patch<Character>(
    url,
    updateNameRequest,
    {
      headers: { Authorization: `Bearer ${jwt}` },
    },
  );
  return response.data;
}

export async function updateCharacterPreferences(
  characterId: string,
  updatePreferencesRequest: UpdatePreferencesRequest,
): Promise<Character> {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/preferences`);
  const response = await axiosInstance.patch<Character>(
    url,
    updatePreferencesRequest,
    {
      headers: { Authorization: `Bearer ${jwt}` },
    },
  );
  return response.data;
}

export async function addClassToCharacter(
  characterId: string,
  addClassRequest: AddClassRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/add-class`);
  const response = await axiosInstance.patch<Character>(url, addClassRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function updateCharacterXp(
  characterId: string,
  addClassRequest: UpdateXpRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/xp`);
  const response = await axiosInstance.patch<Character>(url, addClassRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function updateCharacterHp(
  characterId: string,
  addClassRequest: UpdateHpRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/hp`);
  const response = await axiosInstance.patch<Character>(url, addClassRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function deleteCharacter(characterId: string) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}`);
  await axiosInstance.delete(url, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return characterId;
}
