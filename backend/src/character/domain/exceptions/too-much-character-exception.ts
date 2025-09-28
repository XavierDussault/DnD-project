import { DomainError, Status } from 'src/errors/domain/domain-error';

export class TooMuchCharacterException extends Error implements DomainError {
  readonly status = Status.Invalid;
  readonly message = 'Too much character';
}
