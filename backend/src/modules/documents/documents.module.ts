import { Module } from '@nestjs/common';
import { DocumentsController } from './documents.controller.js';
import { DocumentsService } from './documents.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Document } from './entities/documents.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Document])],
  controllers: [DocumentsController],
  providers: [DocumentsService]
})
export class DocumentsModule {}
