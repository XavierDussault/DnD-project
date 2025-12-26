import type { ProviderId } from './auth-provider-id';

export class AuthUser {
  readonly idToken: string;
  readonly uid: string;
  readonly email: string;
  readonly name: string;
  readonly providerId: ProviderId;

  constructor(data: AuthUser) {
    Object.assign(this, data);
  }
}
