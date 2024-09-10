import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthUser } from 'src/auth/domain/auth-user';
import * as jwksClient from 'jwks-rsa';
import { promisify } from 'util';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      algorithms: ['RS256'],
      secretOrKeyProvider: async (_request, rawJwtToken, done) => {
        const client = jwksClient({
          jwksUri: 'https://www.googleapis.com/oauth2/v3/certs',
        });

        const decodedHeader = jwt.decode(rawJwtToken, { complete: true });
        const getSigningKey = promisify(client.getSigningKey.bind(client));
        const key = await getSigningKey(decodedHeader.header.kid);
        const signingKey = key.getPublicKey();

        done(null, signingKey);
      },
    });
  }

  async validate(payload): Promise<AuthUser> {
    return {
      uid: payload.sub,
      email: payload.email,
      name: payload.name,
      providerId: 'google.com',
      idToken: payload.idToken,
    };
  }
}
