import type { LogLevel } from '@nestjs/common';

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production';
      LOG_LEVEL: undefined | LogLevel;
    }
  }
}
