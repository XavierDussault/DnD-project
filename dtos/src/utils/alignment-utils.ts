import { Character } from "~dtos/dto/character-dto";
import { Alignment } from "~dtos/enums/alignment";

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

