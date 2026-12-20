import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { RegisterDTO } from '../users/dto/register.dto';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  let service: AuthService;
  const usersService = {
    register: vi.fn(),
    login: vi.fn(),
  };
  const jwtService = {
    signAsync: vi.fn(),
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
    jwtService.signAsync.mockResolvedValue('signed-token');

    await expect(
      service.login(
        { email: user.email, password: 'StrongPassword1!' },
        '127.0.0.1',
      ),
    ).resolves.toEqual({
      access_token: 'signed-token',
      user,
    });
    expect(jwtService.signAsync).toHaveBeenCalledWith({
      sub: user.id,
      username: user.name,
    });
  });
});
