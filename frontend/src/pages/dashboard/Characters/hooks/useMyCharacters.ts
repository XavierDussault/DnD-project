import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MY_CHARACTERS_KEY } from "@/utils/query-keys";
import {
  createCharacter,
  deleteCharacter,
  getCharacters,
} from "../services/character-service";
import { Character } from "~dtos/dto/character-dto";
import useDisplayError from "@/hooks/useDisplayError";
import { useNavigate } from "react-router-dom";

function useMyCharacters() {
  const QUERY_KEY = MY_CHARACTERS_KEY;
  const navigate = useNavigate();
  const { displayError } = useDisplayError();

  const {
    data,
    isPending: getMyCharactersPending,
    error: getMyCharactersError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: getCharacters,
  });

  const queryClient = useQueryClient();

  const {
    mutate: create,
    error: createError,
    isPending: createPending,
  } = useMutation({
    mutationFn: () => createCharacter(),
    onSuccess: (createdCharacter: Character) => {
      queryClient.setQueryData<Character[]>(QUERY_KEY, (characters) => [
        ...(characters ?? []),
        createdCharacter,
      ]);
      navigate(`builder/${createdCharacter.id}/home-manage`, {
        relative: "route",
      });
    },
    onError: (error) => displayError(error),
  });

  const {
    mutate: deleteMyCharacter,
    error: deleteError,
    isPending: deletePending,
  } = useMutation({
    mutationFn: (character: Character) => deleteCharacter(character.id),
    onSuccess: (characterId: string) => {
      const updatedCharacters = queryClient
        .getQueryData<Character[]>(QUERY_KEY)
        ?.filter((character) => character.id !== characterId);
      queryClient.setQueryData(QUERY_KEY, updatedCharacters);
    },
  });

  return {
    characters: data,
    create: create,
    deleteCharacter: deleteMyCharacter,
    isPending: getMyCharactersPending ?? createPending ?? deletePending,
    error: getMyCharactersError ?? createError ?? deleteError,
  };
}

export default useMyCharacters;
