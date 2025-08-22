import { useMutationFactory } from "@/hooks/useMutationFactory";
import { CHARACTER_KEY } from "@/utils/query-keys";
import { Character } from "~dtos/dto/character-dto";

export function useCharacterMutationFactory(characterId: string) {
  const queryKey = CHARACTER_KEY(characterId);
  return useMutationFactory<Character>(queryKey);
}
