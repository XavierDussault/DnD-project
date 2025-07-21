import { DomainError, Status } from 'src/errors/domain/domain-error';

export class UnhandledChoiceException extends Error implements DomainError {
  readonly status = Status.Invalid;
  readonly message = 'Could not handle choice';
}
