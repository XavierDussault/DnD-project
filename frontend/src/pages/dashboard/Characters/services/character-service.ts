import { getCookie } from "typescript-cookie";
import axiosInstance from "@/utils/AxiosSetup";
import { build } from "@/utils/url-builder";
import { Character } from "~dtos/dto/character-dto";
import { UpdateDiceGroupRequest } from "~dtos/requests/character/update-dice-group-request";
import { RollDiceRequest } from "~dtos/requests/character/roll-dice-request";
import { UpdateAbilityScoresRequest } from "~dtos/requests/character/update-ability-scores-request";

const API_ENDPOINT = "/characters";

function getAuthHeaders() {
  const jwt = getCookie("jwt");
  return { Authorization: `Bearer ${jwt}` };
}

async function apiGet<T>(url: string) {
  const response = await axiosInstance.get<T>(build(url), {
    headers: getAuthHeaders(),
  });
  return response.data;
}

async function apiPost<T>(url: string, data = {}) {
  const response = await axiosInstance.post<T>(build(url), data, {
    headers: getAuthHeaders(),
  });
  return response.data;
}

async function apiPatch<T, U>(url: string, data: U) {
  const response = await axiosInstance.patch<T>(build(url), data, {
    headers: getAuthHeaders(),
  });
  return response.data;
}

async function apiDelete(url: string) {
  await axiosInstance.delete(build(url), { headers: getAuthHeaders() });
}

export const getCharacters = () => apiGet<Character[]>(API_ENDPOINT);
export const getCharacter = (characterId: string) =>
  apiGet<Character>(`${API_ENDPOINT}/${characterId}`);
export const createCharacter = () => apiPost<Character>(API_ENDPOINT);

export const updateCharacterName = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/name`, data);
export const updateCharacterPreferences = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/preferences`, data);
export const updateCharacterXp = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/xp`, data);
export const updateCharacterHp = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/hp`, data);
export const updateCharacterClassLevel = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/class-level`, data);
export const updateCharacterChoice = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/choice`, data);
export const updateSpell = (
  id: string,
  data: any,
  action: "learn" | "remove",
) => apiPatch<Character, any>(`${API_ENDPOINT}/${id}/spells/${action}`, data);
export const addClassToCharacter = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/add-class`, data);
export const removeCharacterClass = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/remove-class`, data);
export const updateCharacterCharacteristics = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/characteristics`, data);
export const updateCharacterNotes = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/notes`, data);
export const updateCharacterSpecies = (id: string, data: any) =>
  apiPatch<Character, any>(`${API_ENDPOINT}/${id}/species`, data);
export const updateDiceGroup = (
  id: string,
  action: "add" | "remove" | "reset" | "roll" | "apply",
  data?: UpdateDiceGroupRequest | RollDiceRequest,
) =>
  apiPatch<Character, UpdateDiceGroupRequest | RollDiceRequest | undefined>(
    `${API_ENDPOINT}/${id}/diceGroups/${action}`,
    data,
  );
export const updateCharacterAbilityScores = (
  id: string,
  data: UpdateAbilityScoresRequest,
) =>
  apiPatch<Character, UpdateAbilityScoresRequest>(
    `${API_ENDPOINT}/${id}/abilityScores`,
    data,
  );

export async function deleteCharacter(characterId: string) {
  await apiDelete(`${API_ENDPOINT}/${characterId}`);
  return characterId;
}
