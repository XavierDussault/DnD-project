import { AuthUser } from '@/auth/domain/auth-user';

declare module 'express-serve-static-core' {
  interface Request {
    user?: Partial<AuthUser>;
  }
}
