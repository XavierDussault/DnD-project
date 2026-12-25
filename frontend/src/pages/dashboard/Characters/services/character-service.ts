import { apiDelete, apiGet, apiPatch, apiPost } from "@/services/api-client";
import { Character } from "~dtos/dto/character-dto";
import { ChangeSpeciesRequest } from "~dtos/requests/character/change-species-request";
import { UpdateChargeRequest } from "~dtos/requests/character/update-charge-request";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { UpdateFeatRequest } from "~dtos/requests/character/update-feat-request";
import { UpdateHpRequest } from "~dtos/requests/character/update-hp-request";
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";
import { UpdateSpellSlotsRequest } from "~dtos/requests/character/update-spell-slots-request";
import { UpdateXpRequest } from "~dtos/requests/character/update-xp-request";
import { TakeRestRequest } from "~dtos/requests/character/take-rest-request";
import { TakeRestResponse } from "~dtos/dto/take-rest-response";
const API_ENDPOINT = "/characters";

export const getCharacters = () => apiGet<Character[]>(API_ENDPOINT);
export const getCharacter = (characterId: string) =>
  apiGet<Character>(`${API_ENDPOINT}/${characterId}`);
export const createCharacter = () => apiPost<Character>(API_ENDPOINT);

export const updateCharacterName = (id: string, data: UpdateNameRequest) =>
  apiPatch<Character, UpdateNameRequest>(`${API_ENDPOINT}/${id}/name`, data);
export const updateCharacterPreferences = (
  id: string,
  data: UpdatePreferencesRequest,
) =>
  apiPatch<Character, UpdatePreferencesRequest>(
    `${API_ENDPOINT}/${id}/preferences`,
    data,
  );
export const updateCharacterXp = (id: string, data: UpdateXpRequest) =>
  apiPatch<Character, UpdateXpRequest>(`${API_ENDPOINT}/${id}/xp`, data);
export const updateCharacterHp = (id: string, data: UpdateHpRequest) =>
  apiPatch<Character, UpdateHpRequest>(`${API_ENDPOINT}/${id}/hp`, data);
export const updateCharacterChoice = (id: string, data: UpdateChoiceRequest) =>
  apiPatch<Character, UpdateChoiceRequest>(
    `${API_ENDPOINT}/${id}/choice`,
    data,
  );
export const updateCharacterFeat = (id: string, data: UpdateFeatRequest) =>
  apiPatch<Character, UpdateFeatRequest>(`${API_ENDPOINT}/${id}/feats`, data);
export const updateCharacterSpecies = (
  id: string,
  data: ChangeSpeciesRequest,
) =>
  apiPatch<Character, ChangeSpeciesRequest>(
    `${API_ENDPOINT}/${id}/species`,
    data,
  );

export const updateCharacterChargeUsage = (
  id: string,
  data: UpdateChargeRequest,
) =>
  apiPatch<Character, UpdateChargeRequest>(
    `${API_ENDPOINT}/${id}/charge-usage`,
    data,
  );

export const updateCharacterSpellSlotsUsage = (
  id: string,
  data: UpdateSpellSlotsRequest,
) =>
  apiPatch<Character, UpdateSpellSlotsRequest>(
    `${API_ENDPOINT}/${id}/spell-slots-usage`,
    data,
  );

export const takeCharacterRest = (id: string, data: TakeRestRequest) =>
  apiPost<TakeRestResponse, TakeRestRequest>(
    `${API_ENDPOINT}/${id}/rest`,
    data,
  );

export async function deleteCharacter(characterId: string) {
  await apiDelete(`${API_ENDPOINT}/${characterId}`);
  return characterId;
}
