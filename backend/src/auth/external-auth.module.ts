import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GoogleOAuth2 } from './infrastructure/google-oauth2';
import { ClsModule } from 'nestjs-cls';
import { AuthUser } from './domain/auth-user';
import { cloudConfig } from 'src/config/cloud.config';

@Module({
  imports: [
    ConfigModule.forFeature(cloudConfig),
    ClsModule.forFeature(AuthUser),
  ],
  providers: [GoogleOAuth2],
  exports: [GoogleOAuth2],
})
export class ExternalAuthModule {}
