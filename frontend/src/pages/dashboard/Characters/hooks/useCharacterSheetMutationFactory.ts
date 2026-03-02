import { useMutationFactory } from "@/hooks/useMutationFactory";
import { CHARACTER_SHEET_KEY } from "@/utils/query-keys";
import { CharacterSheet } from "~dtos/dto/character-sheet";

export function useCharacterSheetMutationFactory(characterSheetId: string) {
  const queryKey = CHARACTER_SHEET_KEY(characterSheetId);
  return useMutationFactory<CharacterSheet>(queryKey);
}
