import { Test, TestingModule } from '@nestjs/testing';
import { AiConversationController } from './ai_conversation.controller.js';

describe('AiConversationController', () => {
  let controller: AiConversationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AiConversationController],
    }).compile();

    controller = module.get<AiConversationController>(AiConversationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
