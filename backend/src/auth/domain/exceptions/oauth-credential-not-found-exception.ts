import { DomainError, Status } from 'src/errors/domain/domain-error';

export class OauthCredentialNotFoundException
  extends Error
  implements DomainError
{
  readonly status = Status.NotFound;
  constructor() {
    super('Oauth credential not found. You need to logout', {
      cause: 'See blocking function logs',
    });
  }
}
