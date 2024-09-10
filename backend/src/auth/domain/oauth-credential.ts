export interface OauthCredential {
  accessToken: string;
  refreshToken: string;
  expirationTime?: Date;
}
