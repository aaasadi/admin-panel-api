import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { PermissionCreateDto } from "dto/permission-create.dto";
import { PermissionUpdateDto } from "dto/permission-update.dto";
import { Permission } from "entities/permission.entity";
import { Repository } from "typeorm";

@Injectable()
export class PermissionService {
    constructor(
        @InjectRepository(Permission)
        private permissionRepository: Repository<Permission>
    ) { }

    async findAll() {
        return await this.permissionRepository.find();
    }

    async create(dto: PermissionCreateDto) {
        const permission = this.permissionRepository.create(dto);
        return await this.permissionRepository.save(permission);
    }

    async findOne(id: string) {
        const role = await this.permissionRepository.findOneBy({ id });
        if (!role) throw new NotFoundException(`role with id: ${id} not found`);
        return role;
    }

    async update(permission: Permission, dto: PermissionUpdateDto) {
        Object.assign(permission, dto);
        return this.permissionRepository.save(permission);
    }

    async delete(id: string) {
        try {
            await this.permissionRepository.delete(id);
        } catch (err: any) {
            throw new NotFoundException(`role with id: ${id} not found`);
        }
    }
}