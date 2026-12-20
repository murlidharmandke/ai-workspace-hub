import {
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { RegisterDTO } from '../users/dto/register.dto';
import { UsersService } from '../users/users.service';
import { LoginDTO } from './dto/login.dto';
import type * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) {}

    register(dto: RegisterDTO) {
        return this.usersService.register(dto);
    }

    async login(dto: LoginDTO, _ip?: string) {
        const user = await this.usersService.login(dto);
        const tokens = await this.issueTokenPair(user.id, user.name);

        return {
            ...tokens,
            user,
        };
    }

    async refresh(refreshToken: string) {
        let payload: { sub?: number; type?: string };

        try {
            payload = await this.jwtService.verifyAsync(refreshToken, {
                secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
            });
        } catch {
            throw new UnauthorizedException('Invalid refresh token');
        }

        if (
            payload.type !== 'refresh' ||
            typeof payload.sub !== 'number'
        ) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        const user = await this.usersService.findById(payload.sub);
        if (!user) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        return this.issueTokenPair(user.id, user.name);
    }

    private async issueTokenPair(userId: number, username: string) {
        const accessToken = await this.jwtService.signAsync(
            { sub: userId, username },
            {
                secret: this.configService.getOrThrow<string>('JWT_SECRET'),
                expiresIn: this.configService.getOrThrow<string>(
                    'JWT_ACCESS_EXPIRES_IN',
                ) as jwt.SignOptions['expiresIn'],
            },
        );
        const refreshToken = await this.jwtService.signAsync(
            { sub: userId, type: 'refresh' },
            {
                secret: this.configService.getOrThrow<string>(
                    'JWT_REFRESH_SECRET',
                ),
                expiresIn: this.configService.getOrThrow<string>(
                    'JWT_REFRESH_EXPIRES_IN',
                ) as jwt.SignOptions['expiresIn'],
            },
        );

        return {
            access_token: accessToken,
            refresh_token: refreshToken,
        };
    }
}
