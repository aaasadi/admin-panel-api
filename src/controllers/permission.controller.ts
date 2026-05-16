import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { PermissionCreateDto } from "dto/permission-create.dto";
import { PermissionUpdateDto } from "dto/permission-update.dto";
import { PermissionService } from "services/permission.service";

@Controller("permissions")
export class PermissionController {
    constructor(
        private permissionService: PermissionService
    ) { }

    @Get()
    async findAll() {
        return await this.permissionService.findAll();
    }

    @Post("create")
    async create(@Body() dto: PermissionCreateDto) {
        return await this.permissionService.create(dto);
    }

    @Get(":id/find")
    async findById(@Param("id", ParseUUIDPipe) id: string) {
        return await this.permissionService.findOne(id);
    }

    @Patch(":id/update")
    async update(
        @Param("id", ParseUUIDPipe) id: string,
        @Body() dto: PermissionUpdateDto
    ) {
        const permission = await this.permissionService.findOne(id);
        return await this.permissionService.update(permission, dto);
    }

    @Delete(":id/delete")
    async delete(@Param("id", ParseUUIDPipe) id: string) {
        await this.permissionService.delete(id);
        return { message: "permission removed successfully" }
    }
}