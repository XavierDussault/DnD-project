import { DomainError, Status } from 'src/errors/domain/domain-error';

export class TooManyAttunedItemsException extends Error implements DomainError {
  readonly status = Status.Invalid;
  readonly message = 'Too many attuned items';
}
