import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { AuthUser } from 'src/auth/domain/auth-user';

@Injectable()
export class MockUserMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction) {
    req.user = {
      uid: 'user-id',
      email: 'test@example.com',
    } as AuthUser;

    next();
  }
}
