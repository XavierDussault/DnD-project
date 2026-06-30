import { CHARACTER_SHEET_KEY } from "@/utils/query-keys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useErrorBoundary } from "react-error-boundary";
import { UpdateCharacterSheetRequest } from "~dtos/requests/characterSheet/update-characterSheet-request";
import {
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

  if (fetchCharacterError && fetchCharacterError.response?.status !== 403) {
    showBoundary(fetchCharacterError);
  }

  const isPending = [fetchCharacterPending, updateSheet.isPending].some(
    Boolean,
  );

  const error = [fetchCharacterError, updateSheet.error].find(
    (err) => err !== null && err !== undefined,
  );

  return {
    characterSheet,
    isPending,
    error,
    updateSheet: updateSheet.mutate,
  };
}

export default useCharacterSheet;
