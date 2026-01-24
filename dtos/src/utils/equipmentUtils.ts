import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { Alignment } from "~dtos/enums/alignment";
import { BuffName } from "~dtos/enums/buff-name";
import { ClassName } from "~dtos/enums/class-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { DiceRoll } from "~dtos/types/dice-roll";
import EquipmentBuff from "~dtos/types/equipment-buff";
import { findGlobalSpecies } from "./speciesUtils";

export const meetsClassAtunementCondition = (
  character: Character,
  classNames: ClassName[],
) =>
  character.classes.some((classLevel) => classNames.includes(classLevel.name));

export const meetsSpellCastingAtunementCondition = {
  en: "requires attunement by a Spellcaster",
  fr: "harmonisation requise avec un lanceur de sorts",
  condition: (character: Character) => character.spells.length > 0,
};

export const meetsGoodAlignmentAtunementCondition = (character: Character) =>
  [
    Alignment.CHAOTIC_GOOD,
    Alignment.LAWFUL_GOOD,
    Alignment.NEUTRAL_GOOD,
  ].includes(character.characteristics.alignment as Alignment);

export const meetsNeutralAlignmentAtunementCondition = (character: Character) =>
  [Alignment.NEUTRAL, Alignment.NEUTRAL_EVIL, Alignment.NEUTRAL_GOOD].includes(
    character.characteristics.alignment as Alignment,
  );

export const meetsEvilAlignmentAtunementCondition = (character: Character) =>
  [
    Alignment.CHAOTIC_EVIL,
    Alignment.NEUTRAL_EVIL,
    Alignment.LAWFUL_EVIL,
  ].includes(character.characteristics.alignment as Alignment);

export const meetsLawfulAlignmentAtunementCondition = (character: Character) =>
  [
    Alignment.LAWFUL_GOOD,
    Alignment.LAWFUL_NEUTRAL,
    Alignment.LAWFUL_EVIL,
  ].includes(character.characteristics.alignment as Alignment);

export const meetsAlignmentAtunementCondition = (
  character: Character,
  alignment: Alignment,
) => alignment === (character.characteristics.alignment as Alignment);

export const meetsRacialAtunementCondition = (
  character: Character,
  species: SpeciesName,
) => {
  const {parentSpecies,referenceSpecies} = findGlobalSpecies(character.species);
  return parentSpecies?.name === species || referenceSpecies?.name === species;
};

export const rechargeChargesBasedOnDiceRoll = (
  dice: DiceRoll,
  modifier = 0,
  diceAmount = 1,
): number => {
  let total = 0;

  for (let i = 0; i < diceAmount; i++) {
    total += Math.floor(Math.random() * dice) + 1;
  }

  return total + modifier;
};

export const isArmorBuff = (buff: EquipmentBuff): boolean =>
  buff.name === BuffName.RESISTANCE ||
  buff.name === BuffName.VULNERABILITY ||
  buff.name === BuffName.ADAMANTINE ||
  buff.name === BuffName.MITHRAL;

export const resolveBuffValue = <T>(
  value: T | ((equipment?: Equipment) => T),
  equipment?: Equipment,
): T =>
  typeof value === "function"
    ? (value as (e?: Equipment) => T)(equipment)
    : value;
