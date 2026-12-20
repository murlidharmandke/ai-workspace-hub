import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { RegisterDTO } from '../users/dto/register.dto';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  let service: AuthService;
  const usersService = {
    register: vi.fn(),
    login: vi.fn(),
    findById: vi.fn(),
  };
  const jwtService = {
    signAsync: vi.fn(),
    verifyAsync: vi.fn(),
  };
  const configService = {
    getOrThrow: vi.fn((key: string) => {
      const values: Record<string, string> = {
        JWT_SECRET: 'test-secret',
        JWT_REFRESH_SECRET: 'test-refresh-secret',
        JWT_ACCESS_EXPIRES_IN: '15m',
        JWT_REFRESH_EXPIRES_IN: '7d',
      };
      return values[key];
    }),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: usersService,
        },
        {
          provide: JwtService,
          useValue: jwtService,
        },
        {
          provide: ConfigService,
          useValue: configService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('delegates registration to the users service', async () => {
    const registration: RegisterDTO = {
      name: 'Murlidhar',
      email: 'murlidhar@example.com',
      password: 'StrongPassword1!',
      organizationId: '4f8c7d04-e671-4b25-8304-f18d7dc4fe98',
    };
    const result = { id: 1, email: registration.email };
    usersService.register.mockResolvedValue(result);

    await expect(service.register(registration)).resolves.toBe(result);
    expect(usersService.register).toHaveBeenCalledWith(registration);
  });

  it('returns a signed access token after login', async () => {
    const user = {
      id: 1,
      name: 'Murlidhar',
      email: 'murlidhar@example.com',
    };
    usersService.login.mockResolvedValue(user);
    jwtService.signAsync
      .mockResolvedValueOnce('signed-token')
      .mockResolvedValueOnce('refresh-token');

    await expect(
      service.login(
        { email: user.email, password: 'StrongPassword1!' },
        '127.0.0.1',
      ),
    ).resolves.toEqual({
      access_token: 'signed-token',
      refresh_token: 'refresh-token',
      user,
    });
    expect(jwtService.signAsync).toHaveBeenCalledTimes(2);
  });

  it('issues a new token pair for a valid refresh token', async () => {
    const user = {
      id: 1,
      name: 'Murlidhar',
      email: 'murlidhar@example.com',
    };
    jwtService.verifyAsync.mockResolvedValue({
      sub: user.id,
      type: 'refresh',
    });
    usersService.findById.mockResolvedValue(user);
    jwtService.signAsync
      .mockResolvedValueOnce('new-access-token')
      .mockResolvedValueOnce('new-refresh-token');

    await expect(service.refresh('old-refresh-token')).resolves.toEqual({
      access_token: 'new-access-token',
      refresh_token: 'new-refresh-token',
    });
  });
});
