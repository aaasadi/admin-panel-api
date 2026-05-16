import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { UserService } from "./user.service";
import { JwtService } from "@nestjs/jwt";
import { AuthLoginDto } from "dto/auth-login.dto";
import { AuthRegisterDto } from "dto/auth-register.dto";

@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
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
            await this.userService.create({ ...dto, roleId: 1 });
        } catch (err: any) {
            if (err.code === "23505")
                throw new ConflictException('username already used');
            throw err;
        }
    }
}