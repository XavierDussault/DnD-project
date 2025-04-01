import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CHARACTER_KEY } from "@/utils/query-keys";
import {
  addClassToCharacter,
  getCharacter,
  removeCharacterClass,
  updateCharacterChoice,
  updateCharacterClassLevel,
  updateCharacterHp,
  updateCharacterName,
  updateCharacterPreferences,
  updateCharacterXp,
  updateSpell,
} from "../services/character-service";
import { Character } from "~dtos/dto/character-dto";
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";

import useDisplayError from "@/hooks/useDisplayError";
import { ChangeClassRequest } from "~dtos/requests/character/change-class-request";
import { UpdateXpRequest } from "~dtos/requests/character/update-xp-request";
import { AxiosError } from "axios";
import { UpdateHpRequest } from "~dtos/requests/character/update-hp-request";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { SpellRequest } from "~dtos/requests/character/spell-request";

function useCharacter(characterId = "") {
  const QUERY_KEY = CHARACTER_KEY(characterId);
  const { displayError } = useDisplayError();
  const {
    data,
    isPending: fetchCharacterPending,
    error: fetchCharacterError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => getCharacter(characterId),
  });

  const queryClient = useQueryClient();

  const onHandleSuccess = (updatedCharacter: Character) =>
    queryClient.setQueryData(QUERY_KEY, updatedCharacter);

  const onHandleError = (error: AxiosError) => displayError(error);

  const {
    mutate: updateName,
    error: updateNameError,
    isPending: updateNamePending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (updateNameRequest: UpdateNameRequest) =>
      updateCharacterName(characterId, updateNameRequest),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: updatePreferences,
    error: updatePreferencesError,
    isPending: updatePreferencesPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (updatePreferencesRequest: UpdatePreferencesRequest) =>
      updateCharacterPreferences(characterId, updatePreferencesRequest),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: addClass,
    error: addClassError,
    isPending: addClassPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (addClassRequest: ChangeClassRequest) =>
      addClassToCharacter(characterId, addClassRequest),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: updateXp,
    error: updateXpError,
    isPending: updateXpPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (updateXpRequest: UpdateXpRequest) =>
      updateCharacterXp(characterId, updateXpRequest),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: updateHp,
    error: updateHpError,
    isPending: updateHpPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (updateHpRequest: UpdateHpRequest) =>
      updateCharacterHp(characterId, updateHpRequest),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: updateClassLevel,
    error: updateClassLevelError,
    isPending: updateClassLevelPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (updateClassLevelRequest: UpdateClassLevelRequest) =>
      updateCharacterClassLevel(characterId, updateClassLevelRequest),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: removeClass,
    error: removeCharacterClassError,
    isPending: removeCharacterClassPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (removeClassRequest: ChangeClassRequest) =>
      removeCharacterClass(characterId, removeClassRequest),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: updateChoice,
    error: updateChoiceError,
    isPending: updateChoicePending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (updateChoiceRequest: UpdateChoiceRequest) =>
      updateCharacterChoice(characterId, updateChoiceRequest),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: learnSpell,
    error: learnSpellError,
    isPending: learnSpellPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (spellRequest: SpellRequest) =>
      updateSpell(characterId, spellRequest, "learn"),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const {
    mutate: removeSpell,
    error: removeSpellError,
    isPending: removeSpellPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (spellRequest: SpellRequest) =>
      updateSpell(characterId, spellRequest, "remove"),
    onSuccess: onHandleSuccess,
    onError: onHandleError,
  });

  const isCharacterPending =
    fetchCharacterPending ??
    updateNamePending ??
    updatePreferencesPending ??
    addClassPending ??
    updateXpPending ??
    updateHpPending ??
    updateClassLevelPending ??
    removeCharacterClassPending ??
    updateChoicePending ??
    learnSpellPending ??
    removeSpellPending;

  const characterError =
    fetchCharacterError ??
    updateNameError ??
    updatePreferencesError ??
    addClassError ??
    updateXpError ??
    updateHpError ??
    updateClassLevelError ??
    removeCharacterClassError ??
    updateChoiceError ??
    learnSpellError ??
    removeSpellError;

  return {
    updateName,
    updatePreferences,
    addClass,
    updateXp,
    updateHp,
    updateClassLevel,
    removeClass,
    updateChoice,
    learnSpell,
    removeSpell,
    character: data,
    isPending: isCharacterPending,
    error: characterError,
  };
}

export default useCharacter;
