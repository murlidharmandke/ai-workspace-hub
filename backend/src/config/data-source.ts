import 'dotenv/config';
import 'reflect-metadata';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DataSource } from 'typeorm';

const configDirectory = dirname(fileURLToPath(import.meta.url));

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities:[
        configDirectory + '/../modules/**/entities/*.entity.{ts,js}',
    ],
    migrations: [
        configDirectory + '/../database/migrations/*.{ts,js}',
    ],
    synchronize: false,
    migrationsRun: false,
});