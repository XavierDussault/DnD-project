import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwksClient } from 'jwks-rsa';
import { promisify } from 'util';
import { decode, Jwt } from 'jsonwebtoken';
import { AuthUser } from 'src/auth/domain/auth-user';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: true,
      algorithms: ['RS256'],
      secretOrKeyProvider: async (_request, rawJwtToken, done) => {
        try {
          if (!rawJwtToken) {
            return done(new Error('No JWT provided'), null);
          }

          const decodedHeader: Jwt | null = decode(rawJwtToken, {
            complete: true,
          });
          if (!decodedHeader?.header?.kid) {
            return done(new Error('Invalid JWT header'), null);
          }

          const client = new JwksClient({
            jwksUri: 'https://www.googleapis.com/oauth2/v3/certs',
          });
          const getSigningKey = promisify(client.getSigningKey.bind(client));
          const key = await getSigningKey(decodedHeader.header.kid);
          const signingKey = key.getPublicKey();

          return done(null, signingKey);
        } catch (err) {
          return done(err as Error, null);
        }
      },
    });
  }

  async validate(payload): Promise<AuthUser> {
    if (!payload?.sub) {
      return null;
    }

    return {
      uid: payload.sub,
      email: payload.email,
      name: payload.name,
      providerId: 'google.com',
      idToken: payload.idToken,
    };
  }
}
