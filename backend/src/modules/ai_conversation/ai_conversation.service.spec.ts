import { Test, TestingModule } from '@nestjs/testing';
import { AiConversationService } from './ai_conversation.service.js';

describe('AiConversationService', () => {
  let service: AiConversationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AiConversationService],
    }).compile();

    service = module.get<AiConversationService>(AiConversationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
