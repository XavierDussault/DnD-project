import type { Config } from 'jest';

export default async (): Promise<Config> => {
  return {
    moduleFileExtensions: ['js', 'json', 'ts'],
    roots: ['<rootDir>/../test', '<rootDir>'],
    rootDir: '../src',
    testEnvironment: 'node',
    testRegex: '.e2e-spec.ts$',
    transform: {
      '^.+\\.(t|j)s$': ['ts-jest', { isolatedModules: true }],
    },
    moduleNameMapper: {
      '^test/(.*)': '<rootDir>/../test/$1',
      '^src/(.*)': '<rootDir>/$1',
      '^~dtos/(.*)': '<rootDir>/../../dtos/src/$1',
    },
    collectCoverageFrom: ['<rootDir>/**/*.(t|j)s'],
    coverageDirectory: '../test/coverage',
    reporters: ['<rootDir>/../test/reporter.mjs'],
    coveragePathIgnorePatterns: ['.*\\.module\\.(t|j)s$'],
    setupFilesAfterEnv: ['dotenv/config'],
    clearMocks: true,
    resetMocks: true,
  };
};
