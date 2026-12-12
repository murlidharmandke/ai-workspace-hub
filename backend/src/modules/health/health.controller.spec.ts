import { Test, TestingModule } from '@nestjs/testing';
import { PATH_METADATA, VERSION_METADATA } from '@nestjs/common/constants';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return a healthy status', () => {
    expect(controller.checkHealth()).toEqual({ status: 'healthy' });
  });

  it('should use API version 1', () => {
    expect(Reflect.getMetadata(PATH_METADATA, HealthController)).toBe('health');
    expect(Reflect.getMetadata(VERSION_METADATA, HealthController)).toBe('1');
  });
});
