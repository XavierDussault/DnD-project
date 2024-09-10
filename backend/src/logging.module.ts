import {
  Global,
  Injectable,
  Module,
  NestInterceptor,
  type CallHandler,
  type ExecutionContext,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ClsModule, ClsService } from 'nestjs-cls';
import { AuthUser } from './auth/domain/auth-user';
import { OauthUser } from './auth/domain/oauth-user';
import { cloudConfig } from './config/cloud.config';
import { GCPLogger, RequestLogger } from './logging';

@Injectable()
export class ClsProxyProviderInterceptor implements NestInterceptor {
  constructor(readonly clsService: ClsService) {}

  async intercept(_context: ExecutionContext, next: CallHandler) {
    await this.clsService.resolveProxyProviders();
    return next.handle();
  }
}

@Global()
@Module({
  imports: [
    ConfigModule.forFeature(cloudConfig),
    ClsModule.forFeature(AuthUser, OauthUser),
  ],
  providers: [
    GCPLogger,
    RequestLogger,
    {
      provide: APP_INTERCEPTOR,
      useClass: ClsProxyProviderInterceptor,
    },
  ],
  exports: [GCPLogger, RequestLogger],
})
export class LoggingModule {}
