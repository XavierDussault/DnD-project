import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CHARACTER_KEY } from "@/utils/query-keys";
import {
  getCharacter,
  updateCharacterName,
  updateCharacterPreferences,
} from "../services/character-service";
import { Character } from "~dtos/dto/character-dto";
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";

import useDisplayError from "@/hooks/useDisplayError";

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

  const {
    mutate: updateName,
    error: updateNameError,
    isPending: updateNamePending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (updateNameRequest: UpdateNameRequest) =>
      updateCharacterName(characterId, updateNameRequest),
    onSuccess: (updatedCharacter: Character) =>
      queryClient.setQueryData(QUERY_KEY, updatedCharacter),
    onError: (error) => displayError(error),
  });

  const {
    mutate: updatePreferences,
    error: updatePreferencesError,
    isPending: updatePreferencesPending,
  } = useMutation({
    mutationKey: QUERY_KEY,
    mutationFn: (updatePreferencesRequest: UpdatePreferencesRequest) =>
      updateCharacterPreferences(characterId, updatePreferencesRequest),
    onSuccess: (updatedCharacter: Character) =>
      queryClient.setQueryData(QUERY_KEY, updatedCharacter),
    onError: (error) => displayError(error),
  });

  return {
    character: data,
    updateName,
    updatePreferences,
    isPending:
      fetchCharacterPending ?? updateNamePending ?? updatePreferencesPending,
    error: fetchCharacterError ?? updateNameError ?? updatePreferencesError,
  };
}

export default useCharacter;
