import { Inject } from '@nestjs/common';
import { Request } from 'express';
import { CLS_REQ, InjectableProxy } from 'nestjs-cls';
import type { ProviderId } from './auth-provider-id';

@InjectableProxy()
export class AuthUser {
  readonly idToken: string;
  readonly uid: string;
  readonly email: string;
  readonly name: string;
  readonly providerId: ProviderId;

  constructor(@Inject(CLS_REQ) request: Request) {
    Object.assign(this, (request as unknown as Request).user);
  }
}
