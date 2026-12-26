import useDisplayError from "@/hooks/useDisplayError";
import { MY_CHARACTERS_KEY } from "@/utils/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Character } from "~dtos/dto/character-dto";
import {
  createCharacter,
  deleteCharacter,
  getCharacters,
} from "../services/character-service";

function useMyCharacters() {
  const QUERY_KEY = MY_CHARACTERS_KEY;
  const navigate = useNavigate();
  const { displayError } = useDisplayError();
  const queryClient = useQueryClient();

  const {
    data: characters,
    isPending: getMyCharactersPending,
    error: getMyCharactersError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: getCharacters,
  });

  function useCharacterMutation<T, R = void>(
    mutationFn: (data: T) => Promise<R>,
    onSuccess?: (data: R, variables: T) => void,
  ) {
    return useMutation({
      mutationFn,
      onSuccess: (data, variables) => {
        onSuccess?.(data, variables);
      },
      onError: (apiError: AxiosError) => displayError(apiError),
    });
  }

  const create = useCharacterMutation<void, Character>(
    () => createCharacter(),
    (createdCharacter) => {
      queryClient.setQueryData<Character[]>(QUERY_KEY, (characterList) => [
        ...(characterList ?? []),
        createdCharacter,
      ]);
      navigate(`builder/${createdCharacter.id}/settings-manage`, {
        relative: "route",
      });
    },
  );

  const deleteMyCharacter = useCharacterMutation<Character, string>(
    (character) => deleteCharacter(character.id),
    (characterId) => {
      queryClient.setQueryData<Character[]>(
        QUERY_KEY,
        (characterList) =>
          characterList?.filter((c) => c.id !== characterId) ?? [],
      );
    },
  );

  const isPending = [
    getMyCharactersPending,
    create.isPending,
    deleteMyCharacter.isPending,
  ].some(Boolean);
  const error = getMyCharactersError ?? create.error ?? deleteMyCharacter.error;

  return {
    characters,
    isPending,
    error,
    create: create.mutate,
    deleteCharacter: deleteMyCharacter.mutate,
  };
}

export default useMyCharacters;
