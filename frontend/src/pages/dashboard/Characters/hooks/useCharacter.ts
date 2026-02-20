import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CHARACTER_KEY, INVENTORY_KEY } from "@/utils/query-keys";
import {
  getCharacter,
  updateCharacterName,
  updateCharacterPreferences,
  updateCharacterXp,
  updateCharacterHp,
  updateCharacterChoice,
  updateCharacterSpecies,
} from "../services/character-service";
import { AxiosError } from "axios";
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";
import { UpdateXpRequest } from "~dtos/requests/character/update-xp-request";
import { UpdateHpRequest } from "~dtos/requests/character/update-hp-request";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { ChangeSpeciesRequest } from "~dtos/requests/character/change-species-request";
import { useCharacterMutationFactory } from "./useCharacterMutationFactory";
import { useErrorBoundary } from "@/hooks/useErrorBoundary";

function useCharacter(characterId = "") {
  const { useGenericMutation } = useCharacterMutationFactory(characterId);

  const QUERY_KEY = CHARACTER_KEY(characterId);
  const queryClient = useQueryClient();
  const { showBoundary } = useErrorBoundary();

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

  if (fetchCharacterError && fetchCharacterError.response?.status !== 403) {
    showBoundary(fetchCharacterError);
  }

  const updateName = useGenericMutation((data: UpdateNameRequest) =>
    updateCharacterName(characterId, data),
  );

  const updatePreferences = useGenericMutation(
    (data: UpdatePreferencesRequest) => {
      return updateCharacterPreferences(characterId, data);
    },
  );
  const updateXp = useGenericMutation((data: UpdateXpRequest) =>
    updateCharacterXp(characterId, data),
  );
  const updateHp = useGenericMutation((data: UpdateHpRequest) =>
    updateCharacterHp(characterId, data),
  );
  const updateChoice = useGenericMutation(
    (data: UpdateChoiceRequest) => updateCharacterChoice(characterId, data),
    {
      onSuccess: (updatedCharacter) => {
        if (updatedCharacter.inventoryId) {
          queryClient.invalidateQueries({
            queryKey: INVENTORY_KEY(updatedCharacter.inventoryId),
          });
        }
      },
    },
  );
  const changeSpecies = useGenericMutation((data: ChangeSpeciesRequest) =>
    updateCharacterSpecies(characterId, data),
  );

  const isPending = [
    fetchCharacterPending,
    updateName.isPending,
    updatePreferences.isPending,
    updateXp.isPending,
    updateHp.isPending,
    updateChoice.isPending,
    changeSpecies.isPending,
  ].some(Boolean);

  const error = [
    fetchCharacterError,
    updateName.error,
    updatePreferences.error,
    updateXp.error,
    updateHp.error,
    updateChoice.error,
    changeSpecies.error,
  ].find((err) => err !== null && err !== undefined);

  return {
    updateName: updateName.mutate,
    updatePreferences: updatePreferences.mutate,
    updateXp: updateXp.mutate,
    updateHp: updateHp.mutate,
    updateChoice: updateChoice.mutate,
    changeSpecies: changeSpecies.mutate,
    character,
    isPending,
    error,
  };
}

export default useCharacter;
