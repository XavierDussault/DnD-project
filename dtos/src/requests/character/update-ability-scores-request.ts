import { Ability } from "~dtos/enums/ability";

export interface UpdateAbilityScoresRequest {
  ability: Ability;
  baseScore?: number;
  overrideScore?: number;
  scoreModifier?: number;
}
