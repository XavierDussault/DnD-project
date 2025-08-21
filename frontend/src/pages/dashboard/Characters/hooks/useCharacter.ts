import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CHARACTER_KEY } from "@/utils/query-keys";
import {
  getCharacter,
  updateCharacterName,
  updateCharacterPreferences,
  updateCharacterXp,
  updateCharacterHp,
  updateCharacterClassLevel,
  updateCharacterChoice,
  updateSpell,
  addClassToCharacter,
  removeCharacterClass,
  updateCharacterCharacteristics,
  updateCharacterNotes,
  updateCharacterSpecies,
  updateDiceGroup,
  updateCharacterAbilityScores,
} from "../services/character-service";
import { Character } from "~dtos/dto/character-dto";
import useDisplayError from "@/hooks/useDisplayError";
import { AxiosError } from "axios";
import { UpdateDiceGroupRequest } from "~dtos/requests/character/update-dice-group-request";
import { RollDiceRequest } from "~dtos/requests/character/roll-dice-request";
import { UpdateAbilityScoresRequest } from "~dtos/requests/character/update-ability-scores-request";

function useCharacter(characterId = "") {
  const QUERY_KEY = CHARACTER_KEY(characterId);
  const { displayError } = useDisplayError();
  const queryClient = useQueryClient();

  const {
    data: character,
    isPending: fetchCharacterPending,
    error: fetchCharacterError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => getCharacter(characterId),
    staleTime: 1000 * 60 * 10,
    retry(failureCount, newError: AxiosError) {
      return newError.response?.status !== 403 && failureCount < 2;
    },
    placeholderData: () => queryClient.getQueryData(QUERY_KEY),
  });

  const onHandleSuccess = (updatedCharacter: Character) =>
    queryClient.setQueryData(QUERY_KEY, updatedCharacter);

  const onHandleError = (apiError: AxiosError) => displayError(apiError);

  function useCharacterMutation<T>(
    mutationFn: (data: T) => Promise<Character>,
  ) {
    return useMutation({
      mutationFn,
      mutationKey: QUERY_KEY,
      onSuccess: onHandleSuccess,
      onError: onHandleError,
    });
  }

  const updateName = useCharacterMutation((data) =>
    updateCharacterName(characterId, data),
  );
  const updatePreferences = useCharacterMutation((data) => {
    return updateCharacterPreferences(characterId, data);
  });
  const updateXp = useCharacterMutation((data) =>
    updateCharacterXp(characterId, data),
  );
  const updateHp = useCharacterMutation((data) =>
    updateCharacterHp(characterId, data),
  );
  const updateClassLevel = useCharacterMutation((data) =>
    updateCharacterClassLevel(characterId, data),
  );
  const updateChoice = useCharacterMutation((data) =>
    updateCharacterChoice(characterId, data),
  );
  const learnSpell = useCharacterMutation((data) =>
    updateSpell(characterId, data, "learn"),
  );
  const removeSpell = useCharacterMutation((data) =>
    updateSpell(characterId, data, "remove"),
  );
  const addClass = useCharacterMutation((data) =>
    addClassToCharacter(characterId, data),
  );
  const removeClass = useCharacterMutation((data) =>
    removeCharacterClass(characterId, data),
  );
  const updateCharacteristics = useCharacterMutation((data) =>
    updateCharacterCharacteristics(characterId, data),
  );
  const updateNotes = useCharacterMutation((data) =>
    updateCharacterNotes(characterId, data),
  );
  const changeSpecies = useCharacterMutation((data) =>
    updateCharacterSpecies(characterId, data),
  );
  const addDiceGroup = useCharacterMutation(() =>
    updateDiceGroup(characterId, "add"),
  );
  const removeDiceGroup = useCharacterMutation((data: UpdateDiceGroupRequest) =>
    updateDiceGroup(characterId, "remove", data),
  );
  const resetDiceGroup = useCharacterMutation((data: UpdateDiceGroupRequest) =>
    updateDiceGroup(characterId, "reset", data),
  );
  const rollDiceGroup = useCharacterMutation((data: RollDiceRequest) =>
    updateDiceGroup(characterId, "roll", data),
  );
  const applyRolledAbilities = useCharacterMutation(
    (data: UpdateDiceGroupRequest) =>
      updateDiceGroup(characterId, "apply", data),
  );
  const updateAbilityScores = useCharacterMutation(
    (data: UpdateAbilityScoresRequest) =>
      updateCharacterAbilityScores(characterId, data),
  );

  const isPending = [
    fetchCharacterPending,
    updateName.isPending,
    updatePreferences.isPending,
    updateXp.isPending,
    updateHp.isPending,
    updateClassLevel.isPending,
    updateChoice.isPending,
    learnSpell.isPending,
    removeSpell.isPending,
    addClass.isPending,
    removeClass.isPending,
    updateCharacteristics.isPending,
    updateNotes.isPending,
    changeSpecies.isPending,
    addDiceGroup.isPending,
    removeDiceGroup.isPending,
    resetDiceGroup.isPending,
    rollDiceGroup.isPending,
    applyRolledAbilities.isPending,
    updateAbilityScores.isPending,
  ].some(Boolean);

  const error = [
    fetchCharacterError,
    updateName.error,
    updatePreferences.error,
    updateXp.error,
    updateHp.error,
    updateClassLevel.error,
    updateChoice.error,
    learnSpell.error,
    removeSpell.error,
    addClass.error,
    removeClass.error,
    updateCharacteristics.error,
    updateNotes.error,
    changeSpecies.error,
    addDiceGroup.error,
    removeDiceGroup.error,
    resetDiceGroup.error,
    rollDiceGroup.error,
    applyRolledAbilities.error,
    updateAbilityScores.error,
  ].find((err) => err !== null && err !== undefined);

  return {
    updateName: updateName.mutate,
    updatePreferences: updatePreferences.mutate,
    updateXp: updateXp.mutate,
    updateHp: updateHp.mutate,
    updateClassLevel: updateClassLevel.mutate,
    updateChoice: updateChoice.mutate,
    learnSpell: learnSpell.mutate,
    removeSpell: removeSpell.mutate,
    addClass: addClass.mutate,
    removeClass: removeClass.mutate,
    updateCharacteristics: updateCharacteristics.mutate,
    updateNotes: updateNotes.mutate,
    changeSpecies: changeSpecies.mutate,
    addDiceGroup: addDiceGroup.mutate,
    removeDiceGroup: removeDiceGroup.mutate,
    resetDiceGroup: resetDiceGroup.mutate,
    rollDiceGroup: rollDiceGroup.mutate,
    applyRolledAbilities: applyRolledAbilities.mutate,
    updateAbilityScore: updateAbilityScores.mutate,
    character,
    isPending,
    error,
  };
}

export default useCharacter;
