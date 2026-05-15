import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Patch, Post, Put } from "@nestjs/common";
import { UserCreateDto } from "dto/user-create.dto";
import { UserUpdateDto } from "dto/user-update.dto";
import { UsersService } from "services/users.service";

@Controller("users")
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Get()
    async findAllUsers() {
        return this.usersService.findAll();
    }

    @Get(":id/find")
    async findOneUser(@Param("id", ParseIntPipe) id: number) {
        const user = await this.usersService.findOneById(id);
        const { password, ...safeUserData } = user;
        return safeUserData;
    }

    @Post("create")
    async createUser(@Body() dto: UserCreateDto) {
        const user = await this.usersService.create(dto);
        const { password, ...safeUserData } = user;
        return safeUserData;
    }

    @Patch(":id/update")
    async upadteUser(
        @Param("id", ParseIntPipe) id: number,
        @Body() dto: UserUpdateDto
    ) {
        const user = await this.usersService.findOneById(id);
        const { password, ...safeUserData } = await this.usersService.update(user, dto);
        return safeUserData;
    }

    @Delete(":id/delete")
    async deleteUser(@Param("id") id: number) {
        const user = await this.usersService.findOneById(id);
        await this.usersService.remove(user.id);
        return { message: `User with id ${id} removed successfuly` }
    }
}