import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RegisterDTO } from '../users/dto/register.dto';
import { UsersService } from '../users/users.service';
import { LoginDTO } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) {}

    register(dto: RegisterDTO) {
        return this.usersService.register(dto);
    }

    async login(dto: LoginDTO, _ip?: string) {
        const user = await this.usersService.login(dto);
        const accessToken = await this.jwtService.signAsync({
            sub: user.id,
            username: user.name,
        });

        return {
            access_token: accessToken,
            user,
        };
    }
}
