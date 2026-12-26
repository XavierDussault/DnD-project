import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { resolveClassSpellCastingModifier } from "../../CharacterBuilder/components/ClassName/utils/spellUtils";
import { SpellAttackSource } from "../partials/actions/attackTable/SpellAttack";
import useSpellcastingSlots from "../partials/spells/hooks/useSpellcastingSlots";
import { getEquipmentSpellSources } from "../utils/attackFormatUtils";
import {
  applySpellModifiers,
  getFeatureSpellSources,
  getRitualBookSpellSources,
} from "../utils/featureSpellUtils";
import { getSpellAttackBonus, getSpellSaveDc } from "../utils/spellsUtils";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterEquippedItems from "./useCharacterEquippedItems";
import { useSubClassSpells } from "./useSubClassSpells";

function withClassAttack(
  source: SpellAttackSource,
  character: Character,
  equippedItems: Inventory["items"],
): SpellAttackSource {
  const { spell, className } = source;
  if (!className) {
    return source;
  }

  const spellCastingModifier = resolveClassSpellCastingModifier(
    className,
    character.choices,
    character.abilityScores,
    equippedItems,
    spell.edition,
  );

  return {
    ...source,
    fixedAttack: {
      dc: spell.save
        ? getSpellSaveDc(character, equippedItems, spellCastingModifier)
        : undefined,
      toHitBonus: spell.attackRoll
        ? getSpellAttackBonus(character, equippedItems, spellCastingModifier)
        : undefined,
    },
  };
}

export default function useCharacterSpells(character: Character) {
  const { equippedItems } = useCharacterEquippedItems(character);
  const characterClasses = useCharacterClasses(character);
  const { pactSlots } = useSpellcastingSlots(character);

  const { additionalCantrips, additionalSpells, learnedSpells } =
    useSubClassSpells(characterClasses, character);

  const characterSpellSources: SpellAttackSource[] = useMemo(
    () =>
      character.spells.map(({ spell, className }) =>
        withClassAttack({ spell, className }, character, equippedItems),
      ),
    [character, equippedItems],
  );

  const featureSpellSources: SpellAttackSource[] = useMemo(
    () =>
      [
        ...characterClasses.flatMap(({ classLevel, unlockedFeatures }) =>
          getFeatureSpellSources(
            character,
            classLevel.name,
            unlockedFeatures,
            pactSlots?.slotLevel,
          ),
        ),
        ...getRitualBookSpellSources(character),
      ].map((source) => withClassAttack(source, character, equippedItems)),
    [character, characterClasses, equippedItems, pactSlots?.slotLevel],
  );

  const equipmentSpellSources: SpellAttackSource[] = useMemo(
    () => getEquipmentSpellSources(equippedItems),
    [equippedItems],
  );

  const spellModifiers = useMemo(
    () =>
      characterClasses.flatMap(({ unlockedFeatures }) =>
        unlockedFeatures.flatMap((feature) => feature.spellModifiers ?? []),
      ),
    [characterClasses],
  );

  const allSpellSources = useMemo(
    () =>
      [
        characterSpellSources,
        additionalCantrips,
        additionalSpells,
        learnedSpells,
        featureSpellSources,
        equipmentSpellSources,
      ]
        .flat()
        .map((source) =>
          applySpellModifiers(source, spellModifiers, character, equippedItems),
        ),
    [
      additionalCantrips,
      additionalSpells,
      character,
      characterSpellSources,
      equipmentSpellSources,
      equippedItems,
      featureSpellSources,
      learnedSpells,
      spellModifiers,
    ],
  );

  return { allSpellSources, featureSpellSources, learnedSpells };
}
