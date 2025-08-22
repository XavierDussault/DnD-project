import { apiPatch } from "@/services/api-client";
import { Character } from "~dtos/dto/character-dto";
import { ChangeClassRequest } from "~dtos/requests/character/change-class-request";
import { SpellRequest } from "~dtos/requests/character/spell-request";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";
import { SpellAction } from "~dtos/enums/requests/SpellAction";

const API_ENDPOINT = "/characters";

export const updateCharacterClassLevel = (
  id: string,
  data: UpdateClassLevelRequest,
) =>
  apiPatch<Character, UpdateClassLevelRequest>(
    `${API_ENDPOINT}/${id}/class-level`,
    data,
  );
export const updateSpell = (
  id: string,
  data: SpellRequest,
  action: SpellAction,
) =>
  apiPatch<Character, SpellRequest>(
    `${API_ENDPOINT}/${id}/spells/${action}`,
    data,
  );
export const addClassToCharacter = (id: string, data: ChangeClassRequest) =>
  apiPatch<Character, ChangeClassRequest>(
    `${API_ENDPOINT}/${id}/add-class`,
    data,
  );
export const removeCharacterClass = (id: string, data: ChangeClassRequest) =>
  apiPatch<Character, ChangeClassRequest>(
    `${API_ENDPOINT}/${id}/remove-class`,
    data,
  );
