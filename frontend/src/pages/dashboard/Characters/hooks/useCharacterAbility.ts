import { UpdateDiceGroupRequest } from "~dtos/requests/character/update-dice-group-request";
import {
  updateCharacterAbilityScores,
  updateDiceGroup,
} from "../services/character-service";
import { useCharacterMutationFactory } from "./useCharacterMutationFactory";
import { RollDiceRequest } from "~dtos/requests/character/roll-dice-request";
import { UpdateAbilityScoresRequest } from "~dtos/requests/character/update-ability-scores-request";

function useCharacterAbility(characterId = "") {
  const { useGenericMutation } = useCharacterMutationFactory(characterId);

  const addDiceGroup = useGenericMutation(() =>
    updateDiceGroup(characterId, "add"),
  );
  const removeDiceGroup = useGenericMutation((data: UpdateDiceGroupRequest) =>
    updateDiceGroup(characterId, "remove", data),
  );
  const resetDiceGroup = useGenericMutation((data: UpdateDiceGroupRequest) =>
    updateDiceGroup(characterId, "reset", data),
  );
  const rollDiceGroup = useGenericMutation((data: RollDiceRequest) =>
    updateDiceGroup(characterId, "roll", data),
  );
  const applyRolledAbilities = useGenericMutation(
    (data: UpdateDiceGroupRequest) =>
      updateDiceGroup(characterId, "apply", data),
  );
  const updateAbilityScores = useGenericMutation(
    (data: UpdateAbilityScoresRequest) =>
      updateCharacterAbilityScores(characterId, data),
  );

  console.log(
    addDiceGroup.isPending,
    removeDiceGroup.isPending,
    resetDiceGroup.isPending,
    rollDiceGroup.isPending,
    applyRolledAbilities.isPending,
    updateAbilityScores.isPending,
    [
      addDiceGroup.isPending,
      removeDiceGroup.isPending,
      resetDiceGroup.isPending,
      rollDiceGroup.isPending,
      applyRolledAbilities.isPending,
      updateAbilityScores.isPending,
    ].some((pending) => pending),
  );

  const isPending = [
    addDiceGroup.isPending,
    removeDiceGroup.isPending,
    resetDiceGroup.isPending,
    rollDiceGroup.isPending,
    applyRolledAbilities.isPending,
    updateAbilityScores.isPending,
  ].some((pending) => pending);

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
