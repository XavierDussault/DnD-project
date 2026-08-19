import { INVENTORY_KEY } from "@/utils/query-keys";
import { useQueryClient } from "@tanstack/react-query";
import { SpellAction } from "~dtos/enums/requests/SpellAction";
import { ChangeClassRequest } from "~dtos/requests/character/change-class-request";
import { SpellRequest } from "~dtos/requests/character/spell-request";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";
import {
  addClassToCharacter,
  removeCharacterClass,
  updateCharacterClassLevel,
  updateSpell,
} from "../services/character-class-service";
import { useCharacterMutationFactory } from "./useCharacterMutationFactory";

function useCharacterClass(characterId = "") {
  const { useGenericMutation } = useCharacterMutationFactory(characterId);
  const queryClient = useQueryClient();

  const updateClassLevel = useGenericMutation(
    (data: UpdateClassLevelRequest) =>
      updateCharacterClassLevel(characterId, data),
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
  const learnSpell = useGenericMutation((data: SpellRequest) =>
    updateSpell(characterId, data, SpellAction.LEARN),
  );
  const removeSpell = useGenericMutation((data: SpellRequest) =>
    updateSpell(characterId, data, SpellAction.REMOVE),
  );
  const addClass = useGenericMutation((data: ChangeClassRequest) =>
    addClassToCharacter(characterId, data),
  );
  const removeClass = useGenericMutation(
    (data: ChangeClassRequest) => removeCharacterClass(characterId, data),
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

  const isPending = [
    updateClassLevel.isPending,
    learnSpell.isPending,
    removeSpell.isPending,
    addClass.isPending,
    removeClass.isPending,
  ].some(Boolean);

  const error = [
    updateClassLevel.error,
    learnSpell.error,
    removeSpell.error,
    addClass.error,
    removeClass.error,
  ].find((err) => err !== null && err !== undefined);

  return {
    updateClassLevel: updateClassLevel.mutate,
    learnSpell: learnSpell.mutate,
    removeSpell: removeSpell.mutate,
    addClass: addClass.mutate,
    removeClass: removeClass.mutate,
    isPending,
    error,
  };
}

export default useCharacterClass;
