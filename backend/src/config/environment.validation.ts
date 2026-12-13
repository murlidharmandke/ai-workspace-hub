export interface EnvironmentVariables {
  NODE_ENV: 'development' | 'production' | 'test';
  PORT: number;
  DB_HOST: string;
  DB_PORT: number;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  JWT_SECRET: string;
}

function getRequiredString(
  config: Record<string, unknown>,
  key: string,
): string {
  const value = config[key];

  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`${key} is required`);
  }

  return value;
}

function getPort(
  config: Record<string, unknown>,
  key: string,
  defaultValue: number,
): number {
  const value = config[key] ?? defaultValue;
  const port = typeof value === 'number' ? value : Number(value);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`${key} must be a valid port`);
  }

  return port;
}

export function validateEnvironment(
  config: Record<string, unknown>,
): EnvironmentVariables {
  const nodeEnv = config.NODE_ENV ?? 'development';

  if (
    nodeEnv !== 'development' &&
    nodeEnv !== 'production' &&
    nodeEnv !== 'test'
  ) {
    throw new Error('NODE_ENV must be development, production, or test');
  }

  return {
    NODE_ENV: nodeEnv,
    PORT: getPort(config, 'PORT', 3000),
    DB_HOST: getRequiredString(config, 'DB_HOST'),
    DB_PORT: getPort(config, 'DB_PORT', 5432),
    DB_USERNAME: getRequiredString(config, 'DB_USERNAME'),
    DB_PASSWORD: getRequiredString(config, 'DB_PASSWORD'),
    DB_NAME: getRequiredString(config, 'DB_NAME'),
    JWT_SECRET: getRequiredString(config, 'JWT_SECRET'),
  };
}
