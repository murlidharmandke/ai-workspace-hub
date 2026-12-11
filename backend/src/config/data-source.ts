import 'reflect-metadata';
import { DataSource } from 'typeorm';

const configDirectory = __dirname;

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