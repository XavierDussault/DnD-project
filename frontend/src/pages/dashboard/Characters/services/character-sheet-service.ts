import { apiDelete, apiGet, apiPatch } from "@/services/api-client";
import { CharacterSheet, ProficiencySection } from "~dtos/dto/character-sheet";
import { DefenseType } from "~dtos/enums/defense-type";
import { AddDefenseRequest } from "~dtos/requests/characterSheet/add-defense-request";
import { AddProficiencyRequest } from "~dtos/requests/characterSheet/add-proficiency-request";
import { UpdateCharacterSheetRequest } from "~dtos/requests/characterSheet/update-characterSheet-request";

const API_ENDPOINT = "/character-sheets";

export const getCharacterSheet = (characterSheetId: string) =>
  apiGet<CharacterSheet>(`${API_ENDPOINT}/${characterSheetId}`);

export const updateCharacterSheet = (
  characterSheetId: string,
  updateData: UpdateCharacterSheetRequest,
) =>
  apiPatch<CharacterSheet>(`${API_ENDPOINT}/${characterSheetId}`, updateData);

export const addProficiencyToSheet = (
  characterSheetId: string,
  section: ProficiencySection,
  addData: AddProficiencyRequest,
) =>
  apiPatch<CharacterSheet>(
    `${API_ENDPOINT}/${characterSheetId}/proficiencies/${section}`,
    addData,
  );

export const deleteProficiencyFromSheet = (
  characterSheetId: string,
  section: ProficiencySection,
  index: number,
) =>
  apiDelete<CharacterSheet>(
    `${API_ENDPOINT}/${characterSheetId}/proficiencies/${section}/${index}`,
  );

export const addDefenseToSheet = (
  characterSheetId: string,
  section: DefenseType,
  addData: AddDefenseRequest,
) =>
  apiPatch<CharacterSheet>(
    `${API_ENDPOINT}/${characterSheetId}/defenses/${section}`,
    addData,
  );

export const deleteDefenseFromSheet = (
  characterSheetId: string,
  section: DefenseType,
  index: number,
) =>
  apiDelete<CharacterSheet>(
    `${API_ENDPOINT}/${characterSheetId}/defenses/${section}/${index}`,
  );
