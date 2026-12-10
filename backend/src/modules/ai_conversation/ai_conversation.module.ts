import { Module } from '@nestjs/common';
import { AiConversationController } from './ai_conversation.controller.js';
import { AiConversationService } from './ai_conversation.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiConversation } from './entities/ai_conversation.entity.js';
import { User } from '../users/entities/user.entity.js';
import { Project } from '../projects/entities/project.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([AiConversation, User, Project])
  ],
  controllers: [AiConversationController],
  providers: [AiConversationService]
})
export class AiConversationModule {}
