import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { findGlobalSpecies } from "./speciesUtils";

export const meetsClassAtunementCondition = (
  character: Character,
  classNames: ClassName[],
) =>
  character.classes.some((classLevel) => classNames.includes(classLevel.name));

export const meetsRacialAtunementCondition = (
  character: Character,
  species: SpeciesName,
) => {
  const {parentSpecies,referenceSpecies} = findGlobalSpecies(character.species);
  return parentSpecies?.name === species || referenceSpecies?.name === species;
};
