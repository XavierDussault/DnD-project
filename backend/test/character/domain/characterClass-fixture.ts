import {
  CharacterClass,
  SubClass,
} from '~dtos/constants/classes/character-class';
import { Ability } from '~dtos/enums/ability';
import { ClassName } from '~dtos/enums/class-name';
import { Source } from '~dtos/enums/source';
import { SubClassName } from '~dtos/enums/subclass-name';

export function createCharacterClassFixture(
  characterClass: Partial<CharacterClass> = {},
): CharacterClass {
  return {
    type: ClassName.BARBARIAN,
    edition: 2014,
    source: Source.PLAYER_HANDBOOK,
    descriptionEn: 'A martial champion',
    descriptionFr: 'Un champion martial',
    imageUrl: '',
    hitDie: 10,
    primaryAbility: Ability.STRENGTH,
    multiclassRequirements: Ability.STRENGTH,
    proficiencies: {
      armor: [],
      weapons: [],
      savingThrows: [],
      tools: [],
      skills: { types: [], maxOptions: 0 },
      languages: [],
    },
    features: [],
    subclasses: [],
    ...characterClass,
  };
}

export function createSublassFixture(
  subClass: Partial<SubClass> = {},
): SubClass {
  return {
    name: SubClassName.ALCHEMIST,
    source: Source.PLAYER_HANDBOOK,
    edition: 2014,
    features: [],
    descriptionEn: { paragraphs: [{ content: [] }] },
    descriptionFr: { paragraphs: [{ content: [] }] },
    ...subClass,
  };
}
