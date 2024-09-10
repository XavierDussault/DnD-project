import { ConfigType, registerAs } from '@nestjs/config';

export const cloudConfig = registerAs('cloud', () => ({
  gcpProject: process.env.GCP_PROJECT,
  // deployRegion: process.env.DEPLOY_REGION,
  googleOAuthClientId: process.env.GOOGLE_OAUTH_CLIENT_ID,
  googleOAuthClientSecret: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
}));

export const CloudConfig = cloudConfig.KEY;
export type CloudConfig = ConfigType<typeof cloudConfig>;
