import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './modules/users/users.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { TypeOrmModule} from '@nestjs/typeorm'
import { RoleModule } from './modules/role/role.module.js';
import { PermissionsModule } from './modules/permissions/permissions.module.js';
import { OrganizationsModule } from './modules/organizations/organizations.module.js';
import { ProjectsModule } from './modules/projects/projects.module.js';
import { DocumentsModule } from './modules/documents/documents.module.js';
import { AiConversationModule } from './modules/ai_conversation/ai_conversation.module.js';
import { RolePermissionsModule } from './modules/role_permissions/role_permissions.module.js';
import { LoggerModule } from './common/logger/logger.module.js';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';
import { HealthModule } from './modules/health/health.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { validateEnvironment } from './config/environment.validation.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      validate: validateEnvironment,
    }),
    LoggerModule,
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.getOrThrow<string>('DB_HOST'),
        port: configService.getOrThrow<number>('DB_PORT'),
        username: configService.getOrThrow<string>('DB_USERNAME'),
        password: configService.getOrThrow<string>('DB_PASSWORD'),
        database: configService.getOrThrow<string>('DB_NAME'),
        autoLoadEntities: true,
        applicationName: 'ai-workspace-hub',
        synchronize: false,
      }),
    }),
    UsersModule,
    AuthModule,
    RoleModule,
    PermissionsModule,
    OrganizationsModule,
    ProjectsModule,
    DocumentsModule,
    AiConversationModule,
    RolePermissionsModule,
    HealthModule,
  ],
  controllers: [AppController],
  providers: [AppService,{
    provide: APP_FILTER, useClass: AllExceptionsFilter
  },
{
    provide: APP_INTERCEPTOR, useClass: ResponseInterceptor
  }],
})
export class AppModule {}
