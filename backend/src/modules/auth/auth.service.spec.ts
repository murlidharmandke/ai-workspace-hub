import { Test, TestingModule } from '@nestjs/testing';
import { RegisterDTO } from '../users/dto/register.dto';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  let service: AuthService;
  const usersService = {
    register: vi.fn(),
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
});
