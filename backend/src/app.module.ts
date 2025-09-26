import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';
import { ClsModule } from 'nestjs-cls';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthModule } from './health/health.module';
import { LoggingModule } from './logging.module';
import { DatabaseModule } from './database.module';
import { baseConfig } from './config/base.config';
import { configurationValidationSchema } from './config/validation';
import { AppExceptionFilter } from './errors/api/app.exception-filter';
import { cloudConfig } from './config/cloud.config';
import { AuthModule } from './auth/auth.module';
import { AccountModule } from './account/account.module';
import { CharacterModule } from './character/character.module';

const isProd =
  process.env.NODE_ENV === 'production' ||
  !!process.env.FUNCTION_NAME ||
  !!process.env.FIREBASE_CONFIG;
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: isProd ? undefined : ['.env'],
      load: [baseConfig, cloudConfig],
      validationSchema: configurationValidationSchema,
      validationOptions: {
        abortEarly: true,
      },
    }),
    ClsModule.forRoot({ global: true }),
    AuthModule,
    LoggingModule,
    DatabaseModule.forRoot(),
    HealthModule,
    AccountModule,
    CharacterModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_FILTER, useClass: AppExceptionFilter },
  ],
})
export class AppModule {}
