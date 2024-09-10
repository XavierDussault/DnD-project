import { Inject, Injectable } from '@nestjs/common';
import { Auth } from 'googleapis';
import type { OauthCredential } from '../domain/oauth-credential';
import { CloudConfig } from 'src/config/cloud.config';

@Injectable()
export class GoogleOAuth2 {
  readonly client: Auth.OAuth2Client;

  constructor(
    @Inject(CloudConfig)
    {
      googleOAuthClientId: clientId,
      googleOAuthClientSecret: clientSecret,
    }: CloudConfig,
  ) {
    this.client = new Auth.OAuth2Client({ clientId, clientSecret });

    this.client.on('tokens', async (_tokens) => {
      if (this.client.credentials.expiry_date <= Date.now()) {
        const { access_token, refresh_token, expiry_date } =
          this.client.credentials;
        if (!access_token || !refresh_token) {
          throw new Error('Missing credential');
        }

        this.client.setCredentials({
          access_token,
          refresh_token,
          expiry_date,
        });
      }
    });
  }

  getAuthorizedClient({
    accessToken,
    refreshToken,
    expirationTime,
  }: OauthCredential) {
    this.client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken,
      ...(expirationTime ? { expiry_date: expirationTime.getTime() } : {}),
    });

    return this.client;
  }
}
