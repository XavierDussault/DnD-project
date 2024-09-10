import { DomainError, Status } from 'src/errors/domain/domain-error';

type NotEmpty<T> = '' extends T ? string : never;

export class AcceptedUnavailableServiceException
  extends Error
  implements DomainError
{
  readonly status = Status.Accepted;
  readonly message: string;

  constructor(message: NotEmpty<string>, cause: unknown) {
    super(message || 'Unexpected error from upstream server', { cause });
  }
}
