import { apiPatch } from "@/services/api-client";
import { Character } from "~dtos/dto/character-dto";
import { UpdateCharacteristicsRequest } from "~dtos/requests/character/update-characteristics-request";
import { UpdateNotesRequest } from "~dtos/requests/character/update-notes-request";

const API_ENDPOINT = "/characters";
export const updateCharacterCharacteristics = (
  id: string,
  data: UpdateCharacteristicsRequest,
) =>
  apiPatch<Character, UpdateCharacteristicsRequest>(
    `${API_ENDPOINT}/${id}/characteristics`,
    data,
  );
export const updateCharacterNotes = (id: string, data: UpdateNotesRequest) =>
  apiPatch<Character, UpdateNotesRequest>(`${API_ENDPOINT}/${id}/notes`, data);
