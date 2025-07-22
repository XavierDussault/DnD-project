import { MockFactory, TestingModuleBuilder } from '@nestjs/testing';
import { AccountRepository } from 'src/account/domain/account-repository';
import { FindAccountModule } from 'src/account/find-account.module';
import { ExternalAuthModule } from 'src/auth/external-auth.module';
import { GoogleOAuth2 } from 'src/auth/infrastructure/google-oauth2';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { BaseConfig } from 'src/config/base.config';
import { RequestLogger } from 'src/logging';
import { PeopleRepository } from 'src/organization/domain/people-repository';
import { PrismaModule } from 'src/prisma/prisma.module';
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

export const overrideRepoModules = (builder) => {
  builder.overrideModule(FindAccountModule).useModule(
    class M {
      static register() {
        return {
          module: M,
          providers: [
            {
              provide: AccountRepository,
              useValue: {
                findByUserId: jest.fn(),
                save: jest.fn(),
                findById: jest.fn(),
                existsForUser: jest.fn(),
              },
            },
          ],
          exports: [AccountRepository],
        };
      }
    }.register(),
  );
};

export const overrideDb: ModuleFixture = (builder) => {
  builder.overrideModule(PrismaModule).useModule(class M {});
  return (token) => {
    if (token === PrismaService) {
      return {};
    }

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
