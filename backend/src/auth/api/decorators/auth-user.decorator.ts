import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthUser } from '../../domain/auth-user';

export const User = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
