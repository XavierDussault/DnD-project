import { DomainError, Status } from 'src/errors/domain/domain-error';

export class CharacterSheetNotFoundException extends Error implements DomainError {
  readonly status = Status.NotFound;
  readonly message = 'Character sheet not found';
}
