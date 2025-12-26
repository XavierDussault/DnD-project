import { AuthUser } from './auth-user';
import type { OauthCredential } from './oauth-credential';

export class OauthUser extends AuthUser {
  readonly credential: OauthCredential;

  constructor(data: OauthUser) {
    super(data);
  }
}
