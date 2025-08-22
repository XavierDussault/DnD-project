import { apiPatch } from "@/services/api-client";
import { Character } from "~dtos/dto/character-dto";
import { RollDiceRequest } from "~dtos/requests/character/roll-dice-request";
import { UpdateAbilityScoresRequest } from "~dtos/requests/character/update-ability-scores-request";
import { UpdateDiceGroupRequest } from "~dtos/requests/character/update-dice-group-request";
import { DiceGroupAction } from "~dtos/enums/requests/DiceGroupAction";

const API_ENDPOINT = "/characters";

export const updateDiceGroup = (
  id: string,
  action: DiceGroupAction,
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
