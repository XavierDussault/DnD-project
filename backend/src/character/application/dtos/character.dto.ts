import { Character, PreferenceOptions } from '~dtos/dto/character-dto';
import { ClassName } from '~dtos/enums/class-name';

export class CharacterDto implements Character {
  constructor(
    public id: string,
    public name: string,
    public level: number,
    public classNames: ClassName[],
    public preferences: PreferenceOptions,
    public species?: string,
  ) {}
}
