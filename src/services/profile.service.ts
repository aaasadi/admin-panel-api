import { Injectable } from "@nestjs/common";
import { UserService } from "./user.service";
import { Profile } from "entities/profile.entity";

@Injectable()
export class ProfileService {
    constructor(
        private userServie: UserService,
    ) { }

    async get(userId: string): Promise<Profile> {
        const user = await this.userServie.findOneById(userId, { profile: true });
        return user.profile
    }
}