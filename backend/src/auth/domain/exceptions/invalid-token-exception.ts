import { DomainError, Status } from 'src/errors/domain/domain-error';

export class InvalidTokenException extends Error implements DomainError {
  readonly status = Status.Invalid;
  constructor() {
    super('Invalid header accesToken format');
  }
}
