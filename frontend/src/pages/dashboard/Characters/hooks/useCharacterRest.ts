import useDisplayError from "@/hooks/useDisplayError";
import { CHARACTER_KEY, CHARACTER_SHEET_KEY } from "@/utils/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { TakeRestResponse } from "~dtos/dto/take-rest-response";
import { TakeRestRequest } from "~dtos/requests/character/take-rest-request";
import { takeCharacterRest } from "../services/character-service";

export default function useCharacterRest(
  characterId: string,
  characterSheetId: string,
) {
  const queryClient = useQueryClient();
  const { displayError } = useDisplayError();

  const mutation = useMutation<TakeRestResponse, AxiosError, TakeRestRequest>({
    mutationFn: (request) => takeCharacterRest(characterId, request),
    mutationKey: CHARACTER_KEY(characterId),
    onSuccess: ({ character, characterSheet }) => {
      queryClient.setQueryData(CHARACTER_KEY(characterId), character);
      queryClient.setQueryData(
        CHARACTER_SHEET_KEY(characterSheetId),
        characterSheet,
      );
    },
    onError: displayError,
  });

  return {
    takeRest: mutation.mutate,
    isPending: mutation.isPending,
  };
}
