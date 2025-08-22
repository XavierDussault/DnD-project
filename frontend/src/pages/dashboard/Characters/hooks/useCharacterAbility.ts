import { UpdateDiceGroupRequest } from "~dtos/requests/character/update-dice-group-request";
import {
  updateCharacterAbilityScores,
  updateDiceGroup,
} from "../services/character-ability-service";
import { useCharacterMutationFactory } from "./useCharacterMutationFactory";
import { RollDiceRequest } from "~dtos/requests/character/roll-dice-request";
import { UpdateAbilityScoresRequest } from "~dtos/requests/character/update-ability-scores-request";
import { DiceGroupAction } from "~dtos/enums/requests/DiceGroupAction";

function useCharacterAbility(characterId = "") {
  const { useGenericMutation } = useCharacterMutationFactory(characterId);

  const addDiceGroup = useGenericMutation(() =>
    updateDiceGroup(characterId, DiceGroupAction.ADD),
  );
  const removeDiceGroup = useGenericMutation((data: UpdateDiceGroupRequest) =>
    updateDiceGroup(characterId, DiceGroupAction.REMOVE, data),
  );
  const resetDiceGroup = useGenericMutation((data: UpdateDiceGroupRequest) =>
    updateDiceGroup(characterId, DiceGroupAction.RESET, data),
  );
  const rollDiceGroup = useGenericMutation((data: RollDiceRequest) =>
    updateDiceGroup(characterId, DiceGroupAction.ROLL, data),
  );
  const applyRolledAbilities = useGenericMutation(
    (data: UpdateDiceGroupRequest) =>
      updateDiceGroup(characterId, DiceGroupAction.APPLY, data),
  );
  const updateAbilityScores = useGenericMutation(
    (data: UpdateAbilityScoresRequest) =>
      updateCharacterAbilityScores(characterId, data),
  );

  const isPending = [
    addDiceGroup.isPending,
    removeDiceGroup.isPending,
    resetDiceGroup.isPending,
    rollDiceGroup.isPending,
    applyRolledAbilities.isPending,
    updateAbilityScores.isPending,
  ].some(Boolean);

  const error = [
    addDiceGroup.error,
    removeDiceGroup.error,
    resetDiceGroup.error,
    rollDiceGroup.error,
    applyRolledAbilities.error,
    updateAbilityScores.error,
  ].find((err) => err !== null && err !== undefined);

  return {
    addDiceGroup: addDiceGroup.mutate,
    removeDiceGroup: removeDiceGroup.mutate,
    resetDiceGroup: resetDiceGroup.mutate,
    rollDiceGroup: rollDiceGroup.mutate,
    applyRolledAbilities: applyRolledAbilities.mutate,
    updateAbilityScore: updateAbilityScores.mutate,
    isPending,
    error,
  };
}

export default useCharacterAbility;
