import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { resolveClassSpellCastingModifier } from "../../CharacterBuilder/components/ClassName/utils/spellUtils";
import { SpellAttackSource } from "../partials/actions/attackTable/SpellAttack";
import { getEquipmentSpellSources } from "../utils/attackFormatUtils";
import { getSpellAttackBonus, getSpellSaveDc } from "../utils/spellsUtils";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterEquippedItems from "./useCharacterEquippedItems";
import { useSubClassSpells } from "./useSubClassSpells";

export default function useCharacterSpells(character: Character) {
  const { equippedItems } = useCharacterEquippedItems(character);
  const characterClasses = useCharacterClasses(character);
  const classEntries = characterClasses.map((characterClass) => ({
    classLevel: characterClass.classLevel,
    subClass: characterClass.subClass,
  }));

  const { additionalCantrips, additionalSpells, learnedSpells } =
    useSubClassSpells(classEntries, character);

  const characterSpellSources: SpellAttackSource[] = useMemo(
    () =>
      character.spells.map(({ spell, className }) => {
        const spellCastingModifier = resolveClassSpellCastingModifier(
          className,
          character.choices,
          character.abilityScores,
          equippedItems,
          spell.edition,
        );

        return {
          spell,
          className,
          fixedAttack: {
            dc: spell.save
              ? getSpellSaveDc(character, equippedItems, spellCastingModifier)
              : undefined,
            toHitBonus: spell.attackRoll
              ? getSpellAttackBonus(
                  character,
                  equippedItems,
                  spellCastingModifier,
                )
              : undefined,
          },
        } as SpellAttackSource;
      }),
    [character, equippedItems],
  );

  const equipmentSpellSources: SpellAttackSource[] = useMemo(
    () => getEquipmentSpellSources(equippedItems),
    [equippedItems],
  );

  const allSpellSources = useMemo(
    () => [
      ...new Set(
        [
          characterSpellSources,
          additionalCantrips,
          additionalSpells,
          learnedSpells,
          equipmentSpellSources,
        ].flat(),
      ),
    ],
    [
      additionalCantrips,
      additionalSpells,
      characterSpellSources,
      equipmentSpellSources,
      learnedSpells,
    ],
  );

  return { allSpellSources, equipmentSpellSources };
}
