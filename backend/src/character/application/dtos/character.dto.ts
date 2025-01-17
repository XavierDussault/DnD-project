import { Choices } from 'src/character/domain/character';
import {
  Character,
  PreferenceOptions,
  ClassLevel,
  HealthPoints,
  Proficiencies,
} from '~dtos/dto/character-dto';

export class CharacterDto implements Character {
  constructor(
    public id: string,
    public name: string,
    public xp: number,
    public level: number,
    public classes: ClassLevel[],
    public preferences: PreferenceOptions,
    public healthPoints: HealthPoints,
    public hitDice: string[],
    public choices: Choices,
    public proficiencies: Proficiencies,
    public species?: string,
  ) {}
}
