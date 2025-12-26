import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GoogleOAuth2 } from './infrastructure/google-oauth2';
import { cloudConfig } from 'src/config/cloud.config';

@Module({
  imports: [ConfigModule.forFeature(cloudConfig)],
  providers: [GoogleOAuth2],
  exports: [GoogleOAuth2],
})
export class ExternalAuthModule {}
