import { DomainError, Status } from 'src/errors/domain/domain-error';

export class NeedQuantityToAddException extends Error implements DomainError {
  readonly status = Status.Invalid;
  readonly message = 'Quantity must be provided to add item to inventory';
}
