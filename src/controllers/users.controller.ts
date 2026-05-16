import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { UserCreateDto } from "dto/user-create.dto";
import { UserUpdateDto } from "dto/user-update.dto";
import { UserService } from "services/user.service";

@Controller("users")
export class UsersController {
    constructor(private usersService: UserService) { }

    @Get()
    async findAllUsers() {
        return this.usersService.findAll();
    }

    @Post("create")
    async createUser(@Body() dto: UserCreateDto) {
        const user = await this.usersService.create(dto);
        const { password, ...safeUserData } = user;
        return safeUserData;
    }

    @Get(":userId/find")
    async findOneUser(@Param("userId", ParseUUIDPipe) id: string) {
        const user = await this.usersService.findOneById(id, { profile: true, role: true });
        const { password, ...safeUserData } = user;
        return safeUserData;
    }

    @Patch(":userId/update")
    async upadteUser(
        @Param("userId", ParseUUIDPipe) id: string,
        @Body() dto: UserUpdateDto
    ) {
        const user = await this.usersService.findOneById(id);
        const { password, ...safeUserData } = await this.usersService.update(user, dto);
        return safeUserData;
    }

    @Delete(":userId/delete")
    async deleteUser(@Param("userId", ParseUUIDPipe) id: string) {
        const user = await this.usersService.findOneById(id);
        await this.usersService.remove(user.id);
        return { message: `User with id ${id} removed successfuly` }
    }
}