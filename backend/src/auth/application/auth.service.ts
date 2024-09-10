import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Account } from 'src/account/domain/account';
import { AccountRepository } from 'src/account/domain/account-repository';
import { RequestLogger } from 'src/logging';
import { GooglePeopleRepository } from 'src/organization/infrastructure/persistence/google-people-repository';
import { Credentials } from 'google-auth-library';
import * as jwksClient from 'jwks-rsa';
import { promisify } from 'util';
import * as jwt from 'jsonwebtoken';
import { AuthUser } from '../domain/auth-user';

@Injectable()
export class AuthService {
  @Inject()
  private readonly logger: RequestLogger;

  constructor(
    @Inject(AccountRepository)
    private readonly accountRepository: AccountRepository,
  ) {}

  async signIn(jwt_token: string) {
    const user = await this.parseToken(jwt_token);
    const isSignedUp = await this.accountRepository.existsForUser(user.email);

    if (!isSignedUp) {
      await this.signUp(user);
    }
    this.logger.log('User logged in');
  }

  private async signUp({ uid, email }: AuthUser) {
    const accountId = randomUUID();
    const account: Account = {
      email,
      id: accountId,
      userId: uid,
      userName: accountId,
      onboarded: false,
      createdAt: new Date(),
    };

    await this.accountRepository.save(account);

    this.logger.log('Successfully registered user', {
      accountId: account.id,
    });
  }

  private async parseToken(jwt_token: string): Promise<AuthUser> {
    try {
      const client = jwksClient({
        jwksUri: 'https://www.googleapis.com/oauth2/v3/certs',
      });

      const getSigningKey = promisify(client.getSigningKey.bind(client));
      const decodedHeader = jwt.decode(jwt_token, { complete: true });

      const key = await getSigningKey(decodedHeader.header.kid);
      const signingKey = key.getPublicKey();

      const decoded = jwt.verify(jwt_token, signingKey, {
        algorithms: ['RS256'],
      }) as jwt.JwtPayload;

      return {
        idToken: jwt_token,
        name: decoded.name,
        providerId: 'google.com',
        email: decoded.email,
        uid: decoded.sub,
      };
    } catch (error) {
      throw new Error('Token parsing error', { cause: error });
    }
  }
}
