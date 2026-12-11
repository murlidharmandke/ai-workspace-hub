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

@Module({
  imports: [
    LoggerModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? '5432'),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true, 
      applicationName: 'ai-workspace-hub',
      synchronize: true,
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
