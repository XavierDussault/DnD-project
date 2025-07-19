import { CharacterClass } from '~dtos/constants/classes/character-class';
import { Ability } from '~dtos/enums/ability';
import { ClassName } from '~dtos/enums/class-name';
import { Source } from '~dtos/enums/source';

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
    },
    features: [],
    subclasses: [],
    ...characterClass,
  };
}
