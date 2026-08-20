import { MockFactory, TestingModuleBuilder } from '@nestjs/testing';
import { AccountRepository } from 'src/account/domain/account-repository';
import { ExternalAuthModule } from 'src/auth/external-auth.module';
import { GoogleOAuth2 } from 'src/auth/infrastructure/google-oauth2';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { CharacterSheetRepository } from 'src/characterSheet/domain/characterSheet.repository';
import { BaseConfig } from 'src/config/base.config';
import { InventoryRepository } from 'src/equipment/domain/inventory-repository';
import { FirestoreService } from 'src/firebase/firestore.service';
import { RequestLogger } from 'src/logging';
import { PeopleRepository } from 'src/organization/domain/people-repository';
import { PrismaService } from 'src/prisma/prisma.service';

export function composeMockers(...mfs: MockFactory[]): MockFactory {
  return (token) => {
    for (const f of mfs) {
      const mock = f(token);
      if (mock) {
        return mock;
      }
    }

    // eslint-disable-next-line no-console
    console.warn('no mock for token ', token);
  };
}

type ModuleFixture = (builder: TestingModuleBuilder) => MockFactory;

export const overrideAuth: ModuleFixture = (builder) => {
  builder.overrideModule(ExternalAuthModule).useModule(class M {});
  return (token) => {
    if (token === GoogleOAuth2) {
      return {};
    }
  };
};

export const overrideLogger = () => {
  return (token) => {
    if (token === RequestLogger) {
      return {
        error: jest.fn(),
        log: jest.fn(),
        warn: jest.fn(),
      };
    }
  };
};

export const overrideDb: ModuleFixture = (builder) => {
  builder.overrideProvider(FirestoreService).useValue({});
  builder.overrideProvider(PrismaService).useValue({});
  builder.overrideProvider(AccountRepository).useValue({
    findByUserId: jest.fn(),
    save: jest.fn(),
    findById: jest.fn(),
    existsForUser: jest.fn(),
  } as jest.Mocked<AccountRepository>);
  builder.overrideProvider(CharacterRepository).useValue({
    save: jest.fn(),
    findByAccountId: jest.fn(),
    findById: jest.fn(),
    deleteById: jest.fn(),
  } as jest.Mocked<CharacterRepository>);
  builder.overrideProvider(InventoryRepository).useValue({
    save: jest.fn(),
    findById: jest.fn(),
    deleteById: jest.fn(),
  } as jest.Mocked<InventoryRepository>);
  builder.overrideProvider(CharacterSheetRepository).useValue({
    save: jest.fn(),
    findById: jest.fn(),
  } as jest.Mocked<CharacterSheetRepository>);
  return (token) => {
    if (token === AccountRepository) {
      return {
        findByUserId: jest.fn(),
        save: jest.fn(),
        findById: jest.fn(),
        existsForUser: jest.fn(),
      } as jest.Mocked<AccountRepository>;
    }
    if (token === CharacterRepository) {
      return {
        save: jest.fn(),
        findByAccountId: jest.fn(),
        findById: jest.fn(),
        deleteById: jest.fn(),
      } as jest.Mocked<CharacterRepository>;
    }
    if (token === InventoryRepository) {
      return {
        save: jest.fn(),
        findById: jest.fn(),
        deleteById: jest.fn(),
      } as jest.Mocked<InventoryRepository>;
    }
    if (token === CharacterSheetRepository) {
      return {
        save: jest.fn(),
        findById: jest.fn(),
      } as jest.Mocked<CharacterSheetRepository>;
    }
    if (token === PeopleRepository) {
      return {};
    }
  };
};

export const overrideConfigs: ModuleFixture = () => {
  return (token) => {
    if (token === BaseConfig) {
      return {};
    }
  };
};
