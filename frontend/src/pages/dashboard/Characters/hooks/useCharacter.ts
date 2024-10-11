import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CHARACTER_KEY } from "@/utils/query-keys";
import {
  addClassToCharacter,
  getCharacter,
  updateCharacterHp,
  updateCharacterName,
  updateCharacterPreferences,
  updateCharacterXp,
} from "../services/character-service";
import { Character } from "~dtos/dto/character-dto";
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";

import useDisplayError from "@/hooks/useDisplayError";
import { AddClassRequest } from "~dtos/requests/character/add-class-request";
import { UpdateXpRequest } from "~dtos/requests/character/update-xp-request";
import { AxiosError } from "axios";
import { UpdateHpRequest } from "~dtos/requests/character/update-hp-request";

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
    mutationFn: (addClassRequest: AddClassRequest) =>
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

  return {
    updateName,
    updatePreferences,
    addClass,
    updateXp,
    updateHp,
    character: data,
    isPending:
      fetchCharacterPending ??
      updateNamePending ??
      updatePreferencesPending ??
      addClassPending ??
      updateXpPending ??
      updateHpError,
    error:
      fetchCharacterError ??
      updateNameError ??
      updatePreferencesError ??
      addClassError ??
      updateXpError ??
      updateHpPending,
  };
}

export default useCharacter;
