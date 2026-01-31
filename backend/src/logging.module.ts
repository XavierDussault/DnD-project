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
import { ClsService } from 'nestjs-cls';
import { cloudConfig } from './config/cloud.config';
import { GCPLogger, RequestLogger } from './logging';

@Injectable()
export class ClsProxyProviderInterceptor implements NestInterceptor {
  constructor(readonly clsService: ClsService) {}

  async intercept(_context: ExecutionContext, next: CallHandler) {
    return next.handle();
  }
}

@Global()
@Module({
  imports: [ConfigModule.forFeature(cloudConfig)],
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
