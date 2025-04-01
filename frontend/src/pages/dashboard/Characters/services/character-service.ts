import { getCookie } from "typescript-cookie";
import axiosInstance from "@/utils/AxiosSetup";
import { build } from "@/utils/url-builder";
import { Character } from "~dtos/dto/character-dto";
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";
import { ChangeClassRequest } from "~dtos/requests/character/change-class-request";
import { UpdateXpRequest } from "~dtos/requests/character/update-xp-request";
import { UpdateHpRequest } from "~dtos/requests/character/update-hp-request";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { SpellRequest } from "~dtos/requests/character/spell-request";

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
  addClassRequest: ChangeClassRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/add-class`);
  const response = await axiosInstance.patch<Character>(url, addClassRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function removeCharacterClass(
  characterId: string,
  addClassRequest: ChangeClassRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/remove-class`);
  const response = await axiosInstance.patch<Character>(url, addClassRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function updateCharacterXp(
  characterId: string,
  updateXpRequest: UpdateXpRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/xp`);
  const response = await axiosInstance.patch<Character>(url, updateXpRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function updateCharacterHp(
  characterId: string,
  updateHpRequest: UpdateHpRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/hp`);
  const response = await axiosInstance.patch<Character>(url, updateHpRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}

export async function updateCharacterClassLevel(
  characterId: string,
  updateClassLevelRequest: UpdateClassLevelRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/class-level`);
  const response = await axiosInstance.patch<Character>(
    url,
    updateClassLevelRequest,
    {
      headers: { Authorization: `Bearer ${jwt}` },
    },
  );
  return response.data;
}

export async function updateCharacterChoice(
  characterId: string,
  updateChoiceRequest: UpdateChoiceRequest,
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/choice`);
  const response = await axiosInstance.patch<Character>(
    url,
    updateChoiceRequest,
    {
      headers: { Authorization: `Bearer ${jwt}` },
    },
  );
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

export async function updateSpell(
  characterId: string,
  spellRequest: SpellRequest,
  action: "learn" | "remove",
) {
  const jwt = getCookie("jwt");
  const url = build(`${API_ENDPOINT}/${characterId}/spells/${action}`);
  const response = await axiosInstance.patch<Character>(url, spellRequest, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return response.data;
}
