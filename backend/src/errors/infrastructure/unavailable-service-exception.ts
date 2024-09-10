type NotEmpty<T> = '' extends T ? never : T;

export class UnavailableServiceException<T extends string> extends Error {
  readonly message: string;

  constructor(message: NotEmpty<T>, cause: unknown) {
    super(message || 'Unexpected error from upstream server', { cause });
  }
}
