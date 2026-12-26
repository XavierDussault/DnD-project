import { useMemo } from "react";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { SubClass } from "~dtos/types/character-class.type";
import Spell from "~dtos/types/spell.type";
import { computeSubClassSpells } from "../../CharacterBuilder/components/ClassName/utils/spellUtils";
import { SpellAttackSource } from "../partials/actions/attackTable/SpellAttack";

function withAttackSource(
  spells: Spell[],
  className: ClassName,
): SpellAttackSource[] {
  return spells.map((spell) => ({ spell, className }));
}

export function useSubClassSpells(
  classEntries: { classLevel: ClassLevel; subClass?: SubClass }[],
  character: Character,
) {
  return useMemo(() => {
    return classEntries.reduce(
      (acc, { classLevel, subClass }) => {
        const result = computeSubClassSpells(classLevel, subClass, character);
        const className = subClass?.spellCastingClass ?? classLevel.name;

        return {
          learnedSpells: [
            ...acc.learnedSpells,
            ...withAttackSource(result.learnedSpells, className),
          ],
          expendableSpells: [
            ...acc.expendableSpells,
            ...withAttackSource(result.expendableSpells, className),
          ],
          additionalCantrips: [
            ...acc.additionalCantrips,
            ...withAttackSource(result.additionalCantrips, className),
          ],
          additionalSpells: [
            ...acc.additionalSpells,
            ...withAttackSource(result.additionalSpells, className),
          ],
          subClassSpells: [
            ...acc.subClassSpells,
            ...withAttackSource(result.subClassSpells, className),
          ],
        };
      },
      {
        learnedSpells: [] as SpellAttackSource[],
        expendableSpells: [] as SpellAttackSource[],
        additionalCantrips: [] as SpellAttackSource[],
        additionalSpells: [] as SpellAttackSource[],
        subClassSpells: [] as SpellAttackSource[],
      },
    );
  }, [classEntries, character]);
}
