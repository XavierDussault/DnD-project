import { INestApplication } from '@nestjs/common';
import { AppModule } from 'src/app.module';
import request from 'supertest';
import Equipment from '~dtos/constants/equipment/equipment';
import { setupE2ETest } from './setup-e2e';

jest.mock('~dtos/utils/equipmentBuilderUtils', () => {
  const actual = jest.requireActual('~dtos/utils/equipmentBuilderUtils');
  const resolveBuffValue = <T>(
    value: T | ((equipment: Equipment) => T),
    equipment: Equipment,
  ): T =>
    typeof value === 'function'
      ? (value as (e?: Equipment) => T)(equipment)
      : value;

  return {
    ...actual,
    rechargeChargesBasedOnDiceRoll: jest.fn(() => 1),
    resolveBuffValue,
  };
});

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
