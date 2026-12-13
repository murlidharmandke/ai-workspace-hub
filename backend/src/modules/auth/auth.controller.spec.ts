import { Test, TestingModule } from '@nestjs/testing';
import { RegisterDTO } from '../users/dto/register.dto';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

describe('AuthController', () => {
  let controller: AuthController;
  const authService = {
    register: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: authService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('registers a user through the auth service', async () => {
    const registration: RegisterDTO = {
      name: 'Murlidhar',
      email: 'murlidhar@example.com',
      password: 'StrongPassword1!',
    };
    const result = { id: 1, email: registration.email };
    authService.register.mockResolvedValue(result);

    await expect(controller.register(registration)).resolves.toBe(result);
    expect(authService.register).toHaveBeenCalledWith(registration);
  });
});
