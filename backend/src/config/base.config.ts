import { registerAs, type ConfigType } from '@nestjs/config';

export const baseConfig = registerAs('base', () => ({
  env: process.env.NODE_ENV,
  logLevel: process.env.LOG_LEVEL,
  origin: process.env.ORIGIN,
  port: parseInt(process.env.PORT, 10) || 80,
  clientOrigin: process.env.CLIENT_ORIGIN,
}));

export const BaseConfig = baseConfig.KEY;
export type BaseConfig = ConfigType<typeof baseConfig>;
