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
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";
import { UpdateXpRequest } from "~dtos/requests/character/update-xp-request";
import { UpdateHpRequest } from "~dtos/requests/character/update-hp-request";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { SpellRequest } from "~dtos/requests/character/spell-request";
import { ChangeClassRequest } from "~dtos/requests/character/change-class-request";
import { UpdateCharacteristicsRequest } from "~dtos/requests/character/update-characteristics-request";
import { UpdateNotesRequest } from "~dtos/requests/character/update-notes-request";
import { ChangeSpeciesRequest } from "~dtos/requests/character/change-species-request";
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

  const updateName = useCharacterMutation((data: UpdateNameRequest) =>
    updateCharacterName(characterId, data),
  );
  const updatePreferences = useCharacterMutation(
    (data: UpdatePreferencesRequest) => {
      return updateCharacterPreferences(characterId, data);
    },
  );
  const updateXp = useCharacterMutation((data: UpdateXpRequest) =>
    updateCharacterXp(characterId, data),
  );
  const updateHp = useCharacterMutation((data: UpdateHpRequest) =>
    updateCharacterHp(characterId, data),
  );
  const updateClassLevel = useCharacterMutation(
    (data: UpdateClassLevelRequest) =>
      updateCharacterClassLevel(characterId, data),
  );
  const updateChoice = useCharacterMutation((data: UpdateChoiceRequest) =>
    updateCharacterChoice(characterId, data),
  );
  const learnSpell = useCharacterMutation((data: SpellRequest) =>
    updateSpell(characterId, data, "learn"),
  );
  const removeSpell = useCharacterMutation((data: SpellRequest) =>
    updateSpell(characterId, data, "remove"),
  );
  const addClass = useCharacterMutation((data: ChangeClassRequest) =>
    addClassToCharacter(characterId, data),
  );
  const removeClass = useCharacterMutation((data: ChangeClassRequest) =>
    removeCharacterClass(characterId, data),
  );
  const updateCharacteristics = useCharacterMutation(
    (data: UpdateCharacteristicsRequest) =>
      updateCharacterCharacteristics(characterId, data),
  );
  const updateNotes = useCharacterMutation((data: UpdateNotesRequest) =>
    updateCharacterNotes(characterId, data),
  );
  const changeSpecies = useCharacterMutation((data: ChangeSpeciesRequest) =>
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
