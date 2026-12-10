import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './entities/project.entity.js';
import { User } from '../users/entities/user.entity.js';
import { Organization } from '../organizations/entities/organizations.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Project, User, Organization])],
  controllers: [ProjectsController],
  providers: [ProjectsService],
})
export class ProjectsModule {}
