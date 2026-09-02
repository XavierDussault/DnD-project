import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import {
  getPactMagicSlots,
  getPactMagicWarlockLevel,
  getSpellcastingCasterLevel,
  getSpellcastingMaxSlots,
} from "~dtos/utils/spellcastingUtils";

export default function useSpellcastingSlots(character: Character) {
  return useMemo(() => {
    const casterLevel = getSpellcastingCasterLevel(character);
    const spellSlots = getSpellcastingMaxSlots(casterLevel);
    const maxSpellLevel = Math.max(...Object.keys(spellSlots).map(Number), 0);

    const pactLevel = getPactMagicWarlockLevel(character);
    const pactSlots = getPactMagicSlots(character, pactLevel);

    return { spellSlots, maxSpellLevel, pactSlots };
  }, [character]);
}
