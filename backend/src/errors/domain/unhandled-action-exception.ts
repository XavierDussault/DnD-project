import { DomainError, Status } from 'src/errors/domain/domain-error';

export class UnhandledActionException extends Error implements DomainError {
  readonly status = Status.NotFound;
  readonly message = 'Unhandled Action';
}
