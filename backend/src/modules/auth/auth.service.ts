import { Injectable } from '@nestjs/common';
import { RegisterDTO } from '../users/dto/register.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService) {}

    register(dto: RegisterDTO) {
        return this.usersService.register(dto);
    }
    login(email: string, password: string) {
        return this.usersService.login(email, password);
    }
}
