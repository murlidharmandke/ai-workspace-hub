import { Test, TestingModule } from '@nestjs/testing';
import { RegisterDTO } from '../users/dto/register.dto';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

describe('AuthController', () => {
  let controller: AuthController;
  const authService = {
    register: vi.fn(),
    login: vi.fn(),
    refresh: vi.fn(),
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

  it('logs in a user through the auth service', async () => {
    const login = {
      email: 'murlidhar@example.com',
      password: 'StrongPassword1!',
    };
    const result = {
      access_token: 'signed-token',
      user: { id: 1, email: login.email },
    };
    authService.login.mockResolvedValue(result);

    await expect(
      controller.login(login, { ip: '127.0.0.1' }),
    ).resolves.toBe(result);
    expect(authService.login).toHaveBeenCalledWith(login, '127.0.0.1');
  });

  it('returns the authenticated user profile', () => {
    const user = { userId: 1, username: 'Murlidhar' };

    expect(controller.profile({ user })).toBe(user);
  });

  it('refreshes a token pair through the auth service', async () => {
    const result = {
      access_token: 'new-access-token',
      refresh_token: 'new-refresh-token',
    };
    authService.refresh.mockResolvedValue(result);

    await expect(
      controller.refresh({ refreshToken: 'old-refresh-token' }),
    ).resolves.toBe(result);
    expect(authService.refresh).toHaveBeenCalledWith('old-refresh-token');
  });
});
