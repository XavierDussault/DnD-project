import { INestApplication } from '@nestjs/common';
import { AppModule } from 'src/app.module';
import * as request from 'supertest';
import { setupE2ETest } from './setup-e2e';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const { app: application } = await setupE2ETest({ module: AppModule });
    app = application;
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer()).get('/').expect(401);
  });
});
