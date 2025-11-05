import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Account } from 'src/account/domain/account';
import { AccountRepository } from 'src/account/domain/account-repository';
import { RequestLogger } from 'src/logging';
import { JwksClient } from 'jwks-rsa';
import { promisify } from 'node:util';
import { JwtPayload, verify, decode } from 'jsonwebtoken';
import { AuthUser } from '../domain/auth-user';

@Injectable()
export class AuthService {
  @Inject()
  private readonly logger: RequestLogger;

  constructor(
    @Inject(AccountRepository)
    private readonly accountRepository: AccountRepository,
  ) {}

  async signIn(jwtToken: string) {
    const user = await this.parseToken(jwtToken);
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

  private async parseToken(jwtToken: string): Promise<AuthUser> {
    try {
      const client = new JwksClient({
        jwksUri: 'https://www.googleapis.com/oauth2/v3/certs',
      });

      const getSigningKey = promisify(client.getSigningKey.bind(client));
      const decodedHeader = decode(jwtToken, { complete: true });

      const key = await getSigningKey(decodedHeader.header.kid);
      const signingKey = key.getPublicKey();

      const decoded = verify(jwtToken, signingKey, {
        algorithms: ['RS256'],
      }) as JwtPayload;

      return {
        idToken: jwtToken,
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
