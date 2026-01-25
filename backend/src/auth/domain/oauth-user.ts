import { Inject } from '@nestjs/common';
import { Request } from 'express';
import { CLS_REQ } from 'nestjs-cls';
import { AuthUser } from './auth-user';
import type { OauthCredential } from './oauth-credential';

export class OauthUser extends AuthUser {
  readonly credential: OauthCredential;

  constructor(@Inject(CLS_REQ) request: Request) {
    super(request);
  }
}
