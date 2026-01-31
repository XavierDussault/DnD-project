import { ExecutionContext, Injectable } from '@nestjs/common';
import { IS_PUBLIC_KEY } from '../decorators/public-route.decorator';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { ClsService } from 'nestjs-cls';
import { CLS_AUTH_USER } from 'src/cls-keys';
import type { AuthUser } from '../../domain/auth-user';

@Injectable()
export class BearerAuthGuard extends AuthGuard('jwt') {
  constructor(
    private readonly reflector: Reflector,
    private readonly cls: ClsService,
  ) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    return super.canActivate(context);
  }

  handleRequest(err, user, info, context: ExecutionContext, status?) {
    const result = super.handleRequest(err, user, info, context, status);

    if (result) {
      const request = context.switchToHttp().getRequest();
      // ensure we set the CLS key from the request.user (should be populated)
      this.cls.set(CLS_AUTH_USER, (request.user ?? result) as AuthUser);
    }

    return result;
  }
}
