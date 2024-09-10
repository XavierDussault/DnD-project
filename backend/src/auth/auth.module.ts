import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { PassportModule } from '@nestjs/passport';
import { FindAccountModule } from 'src/account/find-account.module';
import { AuthController } from './api/auth.controller';
import { BearerAuthGuard } from './api/guards/bearer-auth.guard';
import { AuthService } from './application/auth.service';
import { ExternalAuthModule } from './external-auth.module';
import { OrganizationModule } from 'src/organization/organization.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './infrastructure/jwt/jwt.strategy';

@Module({
  controllers: [AuthController],
  imports: [
    ExternalAuthModule,
    FindAccountModule,
    OrganizationModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '60m' },
    }),
  ],
  providers: [
    AuthService,
    JwtStrategy,
    { provide: APP_GUARD, useClass: BearerAuthGuard },
  ],
})
export class AuthModule {}
