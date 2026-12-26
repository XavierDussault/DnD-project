import {
  MULTICLASS_PROFICIENCIES_2014,
  MulticlassProficiencies,
} from "~dtos/constants/classes/multiclass-proficiencies";
import { ClassLevel } from "~dtos/dto/character-dto";
import {
  CharacterClass,
  ProficienciesOptions,
} from "~dtos/types/character-class.type";

function getMulticlassTools(
  { proficiencies }: CharacterClass,
  { tools = [], toolChoices = 0 }: MulticlassProficiencies,
): ProficienciesOptions["tools"] {
  const classTools = proficiencies.tools;
  return toolChoices > 0 && !Array.isArray(classTools)
    ? { types: classTools.types, maxOptions: toolChoices }
    : tools;
}

function getMulticlassProficiencies(
  characterClass: CharacterClass,
): ProficienciesOptions {
  const multiclass = MULTICLASS_PROFICIENCIES_2014[characterClass.type];

  return {
    savingThrows: [],
    languages: [],
    armor: multiclass.armor ?? [],
    weapons: multiclass.weapons ?? [],
    tools: getMulticlassTools(characterClass, multiclass),
    skills: {
      types: characterClass.proficiencies.skills.types,
      maxOptions: multiclass.skillChoices ?? 0,
    },
  };
}

export function getGrantedClassProficiencies(
  characterClasses: ClassLevel[],
  characterClass: CharacterClass,
): ProficienciesOptions {
  const [firstClass] = characterClasses;
  const isFirstClass = !firstClass || firstClass.name === characterClass.type;

  return isFirstClass
    ? characterClass.proficiencies
    : getMulticlassProficiencies(characterClass);
}
