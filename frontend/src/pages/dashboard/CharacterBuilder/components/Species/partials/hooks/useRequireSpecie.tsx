import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Character } from "~dtos/dto/character-dto";

export function useRequireSpecies(characterId: string, character?: Character) {
  const navigate = useNavigate();

  useEffect(() => {
    if (character && !character.species) {
      navigate(`/characters/builder/${characterId}/species-manage-choose`, {
        replace: true,
      });
    }
  }, [character, characterId, navigate]);
}
