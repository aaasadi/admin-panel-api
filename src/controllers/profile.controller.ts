import { Controller, Get, Req } from "@nestjs/common";
import { ProfileService } from "services/profile.service";

@Controller("profile")
export class ProfileController {
    constructor(
        private profileService: ProfileService
    ) { }

    @Get()
    async get(@Req() req) {
        return await this.profileService.get(req.user.id);
    }
}