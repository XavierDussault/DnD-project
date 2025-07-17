import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from 'src/app.module';
import * as request from 'supertest';
import { composeMockers, overrideDb } from './module-fixtures';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      imports: [AppModule],
    });

    const dbMocker = overrideDb(moduleSetup);

    moduleSetup.useMocker(composeMockers(dbMocker));

    app = (await moduleSetup.compile()).createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer()).get('/').expect(401);
  });
});
