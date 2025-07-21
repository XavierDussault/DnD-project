import { DomainError, Status } from 'src/errors/domain/domain-error';

export class CharacterNotFoundException extends Error implements DomainError {
  readonly status = Status.NotFound;
  readonly message = 'Character not found';
}
