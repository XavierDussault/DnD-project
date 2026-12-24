import { useErrorBoundary } from "@/hooks/useErrorBoundary";
import { CHARACTER_KEY, INVENTORY_KEY } from "@/utils/query-keys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { ChangeSpeciesRequest } from "~dtos/requests/character/change-species-request";
import { UpdateChargeRequest } from "~dtos/requests/character/update-charge-request";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { UpdateFeatRequest } from "~dtos/requests/character/update-feat-request";
import { UpdateHpRequest } from "~dtos/requests/character/update-hp-request";
import { UpdateNameRequest } from "~dtos/requests/character/update-name-request";
import { UpdatePreferencesRequest } from "~dtos/requests/character/update-preferences-request";
import { UpdateSpellSlotsRequest } from "~dtos/requests/character/update-spell-slots-request";
import { UpdateXpRequest } from "~dtos/requests/character/update-xp-request";
import {
  getCharacter,
  updateCharacterChargeUsage,
  updateCharacterChoice,
  updateCharacterFeat,
  updateCharacterHp,
  updateCharacterName,
  updateCharacterPreferences,
  updateCharacterSpecies,
  updateCharacterSpellSlotsUsage,
  updateCharacterXp,
} from "../services/character-service";
import { useCharacterMutationFactory } from "./useCharacterMutationFactory";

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
    (data: UpdatePreferencesRequest) =>
      updateCharacterPreferences(characterId, data),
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

  const updateFeat = useGenericMutation((data: UpdateFeatRequest) =>
    updateCharacterFeat(characterId, data),
  );

  const changeSpecies = useGenericMutation((data: ChangeSpeciesRequest) =>
    updateCharacterSpecies(characterId, data),
  );

  const updateChargeUsage = useGenericMutation((data: UpdateChargeRequest) =>
    updateCharacterChargeUsage(characterId, data),
  );

  const updateSpellSlotsUsage = useGenericMutation(
    (data: UpdateSpellSlotsRequest) =>
      updateCharacterSpellSlotsUsage(characterId, data),
  );

  const isPending = [
    fetchCharacterPending,
    updateName.isPending,
    updatePreferences.isPending,
    updateXp.isPending,
    updateHp.isPending,
    updateChoice.isPending,
    updateFeat.isPending,
    changeSpecies.isPending,
    updateChargeUsage.isPending,
    updateSpellSlotsUsage.isPending,
  ].some(Boolean);

  const error = [
    fetchCharacterError,
    updateName.error,
    updatePreferences.error,
    updateXp.error,
    updateHp.error,
    updateChoice.error,
    updateFeat.error,
    changeSpecies.error,
    updateChargeUsage.error,
    updateSpellSlotsUsage.error,
  ].find((err) => err !== null && err !== undefined);

  return {
    updateName: updateName.mutate,
    updatePreferences: updatePreferences.mutate,
    updateXp: updateXp.mutate,
    updateHp: updateHp.mutate,
    updateChoice: updateChoice.mutate,
    updateFeat: updateFeat.mutate,
    changeSpecies: changeSpecies.mutate,
    updateChargeUsage: updateChargeUsage.mutate,
    updateSpellSlotsUsage: updateSpellSlotsUsage.mutate,
    character,
    isPending,
    error,
  };
}

export default useCharacter;
