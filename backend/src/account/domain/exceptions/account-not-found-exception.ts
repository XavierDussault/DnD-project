import { DomainError, Status } from 'src/errors/domain/domain-error';

export class AccountNotFoundException extends Error implements DomainError {
  readonly status = Status.NotFound;
  readonly message = 'Account not found';
}
