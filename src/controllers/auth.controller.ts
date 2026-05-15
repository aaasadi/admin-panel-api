import { Body, Controller, Get, Post, Request, InternalServerErrorException } from "@nestjs/common";
import { Public } from "decorators/guard.decorator";
import { AuthLoginDto } from "dto/auth-login.dto";
import { AuthRegisterDto } from "dto/auth-register.dto";
import { AuthService } from "services/auth.service";

@Controller("auth")
export class AuthController {
    constructor(
        private authService: AuthService,
    ) { }

    @Public()
    @Post("login")
    async login(@Body() dto: AuthLoginDto) {
        return await this.authService.login(dto);
    }

    @Public()
    @Post("register")
    async register(@Body() dto: AuthRegisterDto) {
        try {
            await this.authService.register(dto);
            return { message: "user registerd successfuly" };
        } catch (err: any) {
            throw new InternalServerErrorException();
        }
    }

    @Get("profile")
    async profile(@Request() req) {
        const user = await this.authService.profile(req.user.id);
        const { password, isActive, ...safeProfileData } = user;
        return safeProfileData;
    }
}