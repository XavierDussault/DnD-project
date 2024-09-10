import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { initializeApp } from 'firebase-admin/app';
import { AppModule } from 'src/app.module';
import { Firebase } from 'src/auth/infrastructure/firebase/firebase.module';
import { FileModule } from 'src/file/file.module';
import { MeetingReportModule } from 'src/meeting-report/meeting-report.module';
import { TaskModule } from 'src/task/task.module';
import * as request from 'supertest';
import { composeMockers, overrideDb } from './module-fixtures';
import { ChatModule } from 'src/chat/chat.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      imports: [AppModule],
    });

    const dbMocker = overrideDb(moduleSetup);

    moduleSetup
      .overrideModule(FileModule)
      .useModule(class M {})
      .overrideModule(MeetingReportModule)
      .useModule(class M {})
      .overrideModule(TaskModule)
      .useModule(class M {})
      .overrideModule(ChatModule)
      .useModule(class M {})
      .useMocker(composeMockers(dbMocker))
      .overrideProvider(Firebase)
      .useValue({ app: initializeApp({}, 'test') });

    app = (await moduleSetup.compile()).createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer()).get('/').expect(401);
  });
});
