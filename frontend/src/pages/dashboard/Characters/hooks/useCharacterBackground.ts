import { UpdateAppearanceRequest } from "~dtos/requests/character/update-appearance-request";
import { UpdateCharacteristicsRequest } from "~dtos/requests/character/update-characteristics-request";
import { UpdateNotesRequest } from "~dtos/requests/character/update-notes-request";
import {
  updateCharacterAppearance,
  updateCharacterCharacteristics,
  updateCharacterNotes,
} from "../services/character-background-service";
import { useCharacterMutationFactory } from "./useCharacterMutationFactory";

function useCharacterBackground(characterId = "") {
  const { useGenericMutation } = useCharacterMutationFactory(characterId);

  const updateCharacteristics = useGenericMutation(
    (data: UpdateCharacteristicsRequest) =>
      updateCharacterCharacteristics(characterId, data),
  );
  const updateNotes = useGenericMutation((data: UpdateNotesRequest) =>
    updateCharacterNotes(characterId, data),
  );

  const updateAppearance = useGenericMutation((data: UpdateAppearanceRequest) =>
    updateCharacterAppearance(characterId, data),
  );

  const isPending = [
    updateCharacteristics.isPending,
    updateAppearance.isPending,
    updateNotes.isPending,
  ].some(Boolean);

  const error = [
    updateCharacteristics.error,
    updateAppearance.error,
    updateNotes.error,
  ].find((err) => err !== null && err !== undefined);

  return {
    updateCharacteristics: updateCharacteristics.mutate,
    updateNotes: updateNotes.mutate,
    updateAppearance: updateAppearance.mutate,
    isPending,
    error,
  };
}

export default useCharacterBackground;
