import { apiGet } from "@/services/api-client";
import { CharacterSheet } from "~dtos/dto/character-sheet";

const API_ENDPOINT = "/character-sheets";

export const getCharacterSheet = (characterSheetId: string) =>
  apiGet<CharacterSheet>(`${API_ENDPOINT}/${characterSheetId}`);
