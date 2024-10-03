import { DomainError, Status } from 'src/errors/domain/domain-error';

export class CharacterNotFoundExcption extends Error implements DomainError {
  readonly status = Status.NotFound;
  readonly message = 'Character not found';
}
