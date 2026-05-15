import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "./users.service";
import { JwtService } from "@nestjs/jwt";
import { AuthLoginDto } from "dto/auth-login.dto";
import { AuthRegisterDto } from "dto/auth-register.dto";
import { User } from "entities/user.entity";

@Injectable()
export class AuthService {
    constructor(
        private userService: UsersService,
        private jwtService: JwtService
    ) { }

    async login(dto: AuthLoginDto): Promise<{ accessToken: string }> {
        try {
            const user = await this.userService.findOneByUsername(dto.username);
            if (user.password !== dto.password)
                throw new UnauthorizedException("username of password is not correct!");
            const payload = { id: user.id, username: user.username };
            const accessToken = await this.jwtService.signAsync(payload);
            return { accessToken };
        } catch (err: any) {
            if (err instanceof NotFoundException)
                throw new UnauthorizedException("username of password is not correct!");
            throw err;
        }
    }

    async register(dto: AuthRegisterDto): Promise<void> {
        try {
            await this.userService.create({ ...dto });
        } catch (err: any) {
            if (err.code === "23505")
                throw new ConflictException('username already used');
            throw err;
        }
    }

    async profile(userId: number): Promise<User> {
        try {
            const user = await this.userService.findOneById(userId);
            if (!user.isActive) throw new UnauthorizedException("user deactivated");
            return user;
        } catch (err: any) {
            if (err instanceof NotFoundException)
                throw new UnauthorizedException();
            throw err;
        }
    }
}