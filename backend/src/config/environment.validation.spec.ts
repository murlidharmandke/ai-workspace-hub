import { validateEnvironment } from './environment.validation.js';

describe('validateEnvironment', () => {
  it('returns parsed environment values', () => {
    expect(
      validateEnvironment({
        NODE_ENV: 'test',
        PORT: '4000',
        DB_HOST: 'localhost',
        DB_PORT: '5432',
        DB_USERNAME: 'postgres',
        DB_PASSWORD: 'secret',
        DB_NAME: 'workspace',
        JWT_SECRET: 'test-secret',
        JWT_REFRESH_SECRET: 'refresh-secret',
      }),
    ).toEqual({
      NODE_ENV: 'test',
      PORT: 4000,
      DB_HOST: 'localhost',
      DB_PORT: 5432,
      DB_USERNAME: 'postgres',
      DB_PASSWORD: 'secret',
      DB_NAME: 'workspace',
      JWT_SECRET: 'test-secret',
      JWT_REFRESH_SECRET: 'refresh-secret',
      JWT_ACCESS_EXPIRES_IN: '15m',
      JWT_REFRESH_EXPIRES_IN: '7d',
    });
  });

  it('rejects missing required database settings', () => {
    expect(() =>
      validateEnvironment({
        NODE_ENV: 'test',
        DB_HOST: 'localhost',
        DB_PORT: '5432',
        DB_USERNAME: 'postgres',
        DB_NAME: 'workspace',
        JWT_SECRET: 'test-secret',
      }),
    ).toThrow('DB_PASSWORD is required');
  });
});
