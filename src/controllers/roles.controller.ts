import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { RoleCreateDto } from "dto/role-create.dto";
import { RoleUpdateDto } from "dto/role-update.dto";
import { RoleService } from "services/role.service";

@Controller("roles")
export class RolesController {
    constructor(
        private roleService: RoleService
    ) { }

    @Get()
    async findAll() {
        return await this.roleService.findAll();
    }

    @Get(":id/find")
    async findById(@Param("id", ParseUUIDPipe) id: string) {
        return await this.roleService.findOne(id);
    }

    @Post("create")
    async create(@Body() dto: RoleCreateDto) {
        return await this.roleService.create(dto);
    }

    @Patch(":id/update")
    async update(
        @Param("id", ParseUUIDPipe) id: string,
        @Body() dto: RoleUpdateDto
    ) {
        const role = await this.roleService.findOne(id);
        return await this.roleService.update(role, dto);
    }

    @Delete(":id/delete")
    async delete(@Param("id", ParseUUIDPipe) id: string) {
        await this.roleService.delete(id);
        return { message: "role removed successfully" }
    }
}