import { Character } from 'src/character/domain/character';
import { ClassName } from '~dtos/enums/class-name';

export const meetsClassAtunementCondition = (
  character: Character,
  classNames: ClassName[],
) =>
  character.classes.some((classLevel) => classNames.includes(classLevel.name));
