import { Module } from '@nestjs/common';
import { RolePermissionsController } from './role_permissions.controller.js';
import { RolePermissionsService } from './role_permissions.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolePermission } from './entities/role_permissions.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([RolePermission])],
  controllers: [RolePermissionsController],
  providers: [RolePermissionsService]
})
export class RolePermissionsModule {}
