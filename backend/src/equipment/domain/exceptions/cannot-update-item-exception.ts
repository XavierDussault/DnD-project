import { DomainError, Status } from "src/errors/domain/domain-error";


export class CannotUpdateItemException extends Error implements DomainError {
  readonly status = Status.Invalid;
  readonly message = 'Cannot update item';
}
