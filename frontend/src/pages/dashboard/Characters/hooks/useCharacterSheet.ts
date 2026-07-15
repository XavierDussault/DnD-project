import { CHARACTER_SHEET_KEY } from "@/utils/query-keys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useErrorBoundary } from "react-error-boundary";
import { ProficiencySection } from "~dtos/dto/character-sheet";
import { AddProficiencyRequest } from "~dtos/requests/characterSheet/add-proficiency-request";
import { UpdateCharacterSheetRequest } from "~dtos/requests/characterSheet/update-characterSheet-request";
import {
  addProficiencyToSheet,
  deleteProficiencyFromSheet,
  getCharacterSheet,
  updateCharacterSheet,
} from "../services/character-sheet-service";
import { useCharacterSheetMutationFactory } from "./useCharacterSheetMutationFactory";

function useCharacterSheet(characterSheetId = "") {
  const { useGenericMutation } =
    useCharacterSheetMutationFactory(characterSheetId);

  const QUERY_KEY = CHARACTER_SHEET_KEY(characterSheetId);
  const queryClient = useQueryClient();
  const { showBoundary } = useErrorBoundary();

  const {
    data: characterSheet,
    isPending: fetchCharacterPending,
    error: fetchCharacterError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => getCharacterSheet(characterSheetId),
    staleTime: 1000 * 60 * 10,
    retry(failureCount, newError: AxiosError) {
      return newError.response?.status !== 403 && failureCount < 2;
    },
    placeholderData: () => queryClient.getQueryData(QUERY_KEY),
  });

  const updateSheet = useGenericMutation((data: UpdateCharacterSheetRequest) =>
    updateCharacterSheet(characterSheetId, data),
  );

  const addProficiency = useGenericMutation<{
    section: ProficiencySection;
    data: AddProficiencyRequest;
  }>(({ section, data }) =>
    addProficiencyToSheet(characterSheetId, section, data),
  );

  const removeProficiency = useGenericMutation<{
    section: ProficiencySection;
    index: number;
  }>(({ section, index }) =>
    deleteProficiencyFromSheet(characterSheetId, section, index),
  );

  if (fetchCharacterError && fetchCharacterError.response?.status !== 403) {
    showBoundary(fetchCharacterError);
  }

  const isPending = [
    fetchCharacterPending,
    updateSheet.isPending,
    addProficiency.isPending,
    removeProficiency.isPending,
  ].some(Boolean);

  const error = [
    fetchCharacterError,
    updateSheet.error,
    addProficiency.error,
    removeProficiency.error,
  ].find((err) => err !== null && err !== undefined);

  return {
    characterSheet,
    isPending,
    error,
    updateSheet: updateSheet.mutate,
    addProficiency: addProficiency.mutate,
    removeProficiency: removeProficiency.mutate,
  };
}

export default useCharacterSheet;
