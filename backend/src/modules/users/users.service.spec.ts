import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { QueryFailedError } from 'typeorm';
import { Organization } from '../organizations/entities/organizations.entity';
import { RegisterDTO } from './dto/register.dto';
import { User } from './entities/user.entity';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  const usersRepository = {
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
  };
  const organizationsRepository = {
    findOne: vi.fn(),
  };
  const registration: RegisterDTO = {
    name: 'Murlidhar',
    email: 'murlidhar@example.com',
    password: 'StrongPassword1!',
    organizationId: '4f8c7d04-e671-4b25-8304-f18d7dc4fe98',
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: usersRepository,
        },
        {
          provide: getRepositoryToken(Organization),
          useValue: organizationsRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('registers a user with a hashed password', async () => {
    usersRepository.findOne.mockResolvedValue(null);
    organizationsRepository.findOne.mockResolvedValue({
      id: registration.organizationId,
    });
    usersRepository.create.mockImplementation((entity) => entity);
    usersRepository.save.mockImplementation(async (entity) => ({
      ...entity,
      id: 1,
      roleId: null,
      isActive: true,
      isDeleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    const result = await service.register(registration);

    expect(result).not.toHaveProperty('password');
    expect(result.email).toBe(registration.email);
    expect(result.organizationId).toBe(registration.organizationId);

    const createdUser = usersRepository.create.mock.calls[0][0];
    expect(createdUser.password).not.toBe(registration.password);
    await expect(
      bcrypt.compare(registration.password, createdUser.password),
    ).resolves.toBe(true);
  });

  it('rejects an existing email', async () => {
    usersRepository.findOne.mockResolvedValue({ id: 1 });

    await expect(service.register(registration)).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(organizationsRepository.findOne).not.toHaveBeenCalled();
  });

  it('rejects a missing organization', async () => {
    usersRepository.findOne.mockResolvedValue(null);
    organizationsRepository.findOne.mockResolvedValue(null);

    await expect(service.register(registration)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(usersRepository.create).not.toHaveBeenCalled();
  });

  it('handles a concurrent duplicate-email insert', async () => {
    const driverError = Object.assign(new Error('duplicate'), {
      code: '23505',
    });
    usersRepository.findOne.mockResolvedValue(null);
    organizationsRepository.findOne.mockResolvedValue({
      id: registration.organizationId,
    });
    usersRepository.create.mockImplementation((entity) => entity);
    usersRepository.save.mockRejectedValue(
      new QueryFailedError('insert', [], driverError),
    );

    await expect(service.register(registration)).rejects.toBeInstanceOf(
      ConflictException,
    );
  });
});
