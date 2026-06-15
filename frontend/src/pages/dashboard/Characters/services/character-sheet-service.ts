import { apiGet, apiPatch } from "@/services/api-client";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { UpdateCharacterSheetRequest } from "~dtos/requests/characterSheet/update-characterSheet-request";

const API_ENDPOINT = "/character-sheets";

export const getCharacterSheet = (characterSheetId: string) =>
  apiGet<CharacterSheet>(`${API_ENDPOINT}/${characterSheetId}`);

export const updateCharacterSheet = (characterSheetId: string, updateData: UpdateCharacterSheetRequest) =>
  apiPatch<CharacterSheet>(`${API_ENDPOINT}/${characterSheetId}`, updateData);
