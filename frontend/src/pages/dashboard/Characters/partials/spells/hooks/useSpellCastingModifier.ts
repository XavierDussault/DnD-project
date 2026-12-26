import { resolveClassSpellCastingModifier } from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/spellUtils";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { ClassName } from "~dtos/enums/class-name";
import Spell from "~dtos/types/spell.type";
import { SpellAttackSource } from "../../actions/attackTable/SpellAttack";

export function useSpellCastingModifier(
  character: Character,
  equippedItems: Inventory["items"],
  className: ClassName | undefined,
  fixedAttack: SpellAttackSource["fixedAttack"],
  spellEdition: Spell["edition"],
): number {
  return useMemo(() => {
    if (fixedAttack && !className) {
      return Math.max(
        ...character.classes.map((c) =>
          resolveClassSpellCastingModifier(
            c.name,
            character.choices,
            character.abilityScores,
            equippedItems,
            spellEdition,
          ),
        ),
      );
    }
    if (className) {
      return resolveClassSpellCastingModifier(
        className,
        character.choices,
        character.abilityScores,
        equippedItems,
        spellEdition,
      );
    }
    return 0;
  }, [fixedAttack, className, character, equippedItems, spellEdition]);
}
